// app/api/profile/route.ts
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { users, birthDetails } from "@/schema";

// 🔥 10 languages update ki gayi hain
const SUPPORTED_LANGUAGES = ["en", "hi", "hinglish", "te", "ta", "kn", "bn", "mr", "gu", "ml"];
const SUPPORTED_GENDERS = ["Male", "Female", "Other"];

export async function PATCH(request: Request) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const { language, name, gender, dob, birthTime, birthPlace } = body as Record<string, unknown>;

    // Language (existing behaviour — language-only PATCH still works).
    if (language !== undefined) {
      if (typeof language !== "string" || !SUPPORTED_LANGUAGES.includes(language)) {
        return NextResponse.json({ error: "Invalid language" }, { status: 400 });
      }
      await db.update(users).set({ language }).where(eq(users.id, user.id));
    }

    // Display name.
    if (name !== undefined) {
      if (typeof name !== "string" || name.trim().length < 1 || name.trim().length > 100) {
        return NextResponse.json({ error: "Name must be between 1 and 100 characters" }, { status: 400 });
      }
      await db.update(users).set({ name: name.trim() }).where(eq(users.id, user.id));
    }

    // Birth details: all-or-nothing — a half-saved Kundli profile is worse
    // than a clear error. birthDetails requires all four columns (NOT NULL).
    const birthFields = { dob, birthTime, birthPlace };
    const birthProvided = Object.values(birthFields).some((v) => v !== undefined);
    if (birthProvided) {
      if (
        typeof dob !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(dob) ||
        Number.isNaN(Date.parse(dob)) ||
        new Date(dob).getTime() > Date.now() ||
        typeof birthTime !== "string" ||
        !/^\d{2}:\d{2}$/.test(birthTime) ||
        typeof birthPlace !== "string" ||
        birthPlace.trim().length < 1 ||
        birthPlace.trim().length > 200
      ) {
        return NextResponse.json(
          { error: "Valid date of birth, birth time and birth place are required" },
          { status: 400 }
        );
      }
      if (gender !== undefined && (typeof gender !== "string" || !SUPPORTED_GENDERS.includes(gender))) {
        return NextResponse.json({ error: "Invalid gender" }, { status: 400 });
      }
      const genderValue = typeof gender === "string" ? gender : "Not specified";
      const displayName = typeof name === "string" ? name.trim() : user.name || "User";
      await db
        .insert(birthDetails)
        .values({
          userId: user.id,
          name: displayName,
          gender: genderValue,
          dob,
          birthTime,
          birthPlace: birthPlace.trim(),
        })
        .onConflictDoUpdate({
          target: birthDetails.userId,
          set: {
            name: displayName,
            gender: genderValue,
            dob,
            birthTime,
            birthPlace: birthPlace.trim(),
            updatedAt: new Date(),
          },
        });
    } else if (gender !== undefined) {
      // Gender alone (no birth details): store it on the existing row if any.
      if (typeof gender !== "string" || !SUPPORTED_GENDERS.includes(gender)) {
        return NextResponse.json({ error: "Invalid gender" }, { status: 400 });
      }
      await db
        .update(birthDetails)
        .set({ gender })
        .where(eq(birthDetails.userId, user.id));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
