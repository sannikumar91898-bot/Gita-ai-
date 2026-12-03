// app/api/auth/register/route.ts
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// SECURITY (P0): Ye endpoint PERMANENTLY BAND hai (410 Gone).
// Koi bhi UI is route ko call nahi karta — signup/login sirf Firebase
// (email/Google/phone) se hota hai, jo /api/auth/firebase-login se
// aata hai. Purana email/password register (bcrypt + DB password)
// yahan se hata diya gaya hai, taaki koi bhi is raaste se account na
// bana sake. File delete nahi ki gayi hai, sirf neuter ki gayi hai —
// build aur routing dono safe rahein.
function gone() {
  return NextResponse.json(
    {
      error:
        "This registration endpoint is closed. Please sign up from the login page.",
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
