// app/api/auth/login/route.ts
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// SECURITY (P0): Ye endpoint PERMANENTLY BAND hai (410 Gone).
// Koi bhi UI is route ko call nahi karta — login page sirf
// /api/auth/firebase-login use karta hai. Purana email/password login
// (bcrypt + DB password check) yahan se hata diya gaya hai, taaki koi
// bhi is raaste se login na kar sake. File delete nahi ki gayi hai,
// sirf neuter ki gayi hai — build aur routing dono safe rahein.
function gone() {
  return NextResponse.json(
    {
      error:
        "This login endpoint is closed. Please sign in from the login page.",
      code: "ENDPOINT_CLOSED",
    },
    { status: 410 }
  );
}

export async function POST() {
  return gone();
}

export async function GET() {
  return gone();
}
