// lib/guest-carry.ts
// #4 Guest -> login: guest ki birth details login account me le jaana (Option A).
//
// Root cause (main 76051c07 par verify kiya gaya):
// - createGuestUser() (auth.ts) guest row me sirf id + isGuest + language
//   dalta hai — email NULL rehti hai.
// - firebase-login user ko email se dhoondhta hai, isliye `else if
//   (user.isGuest) { // upgrade kar dein }` wali branch guest ke liye
//   kabhi chalti hi nahi — wo DEAD hai (legacy row ke liye rakhi hai).
// - Chat ki details (naam, DOB, birth place...) birthDetails table me
//   guest ke userId par hoti hain; login par naya userId banta hai, to
//   /api/me + /api/chat ko kuch nahi milta aur onboarding step 0 se
//   shuru hota hai.
//
// Option A (auto-carry + confirmation screen):
// - Login ke waqt browser me abhi bhi GUEST session cookie hoti hai
//   (firebase-login use naye session se overwrite karne wala hai).
//   Isliye login route session overwrite se PEHLE guest ko pakadta hai.
// - Login account me pehle se birth details hon to purani hi rehti hain
//   (koi overwrite nahi, koi confirmation nahi).
// - Login account me details NA hon aur guest ke paas hon to login
//   response me `pendingGuestDetails` aata hai aur 15-min httpOnly
//   cookie me guestId rakha jata hai. Client confirmation screen
//   dikhata hai; "Haan" par POST /api/auth/confirm-guest-details
//   details copy karke guest row delete karta hai, "Badlein" par kuch
//   copy/delete nahi hota — user dobara details bharta hai.
// - Wallet, free-message count, chat history is PR me carry NAHI hote
//   (sirf birth details) — wo alag faisla hai.
//
// Ye file sirf pure (DB-free) faisle rakhti hai, taaki inhe bina DB ke
// test kiya ja sake. DB wala hissa firebase-login + confirm route me hai.

export const GUEST_CARRY_COOKIE = "gita_guest_carry";
export const GUEST_CARRY_COOKIE_MAX_AGE_SECONDS = 15 * 60;

/** birthDetails row ka woh hissa jo carry-over ke liye chahiye. */
export type GuestBirthDetailsInput = {
  name: string | null;
  gender: string | null;
  dob: string | null;
  birthTime: string | null;
  birthPlace: string | null;
  isBirthTimeUnknown: boolean | null;
  lat: number | null;
  lng: number | null;
  timeZone: string | null;
  consent: boolean | null;
};

/** Client ko dikhaya jaane wala subset — lat/lng kabhi client ko nahi bhejte. */
export type PendingGuestDetails = {
  name: string;
  dob: string;
  birthPlace: string;
  gender: string;
  birthTime: string;
  isBirthTimeUnknown: boolean;
};

/**
 * Guest ki birth row se confirmation screen wala subset banao.
 * Naam / DOB / birth place me se kuch bhi missing ho to carry ka
 * matlab nahi — null (chat onboarding waise bhi dobara puchega).
 */
export function toPendingGuestDetails(
  birth: GuestBirthDetailsInput | null | undefined
): PendingGuestDetails | null {
  if (!birth) return null;
  if (!birth.name || !birth.dob || !birth.birthPlace) return null;
  return {
    name: birth.name,
    dob: birth.dob,
    birthPlace: birth.birthPlace,
    gender: birth.gender ?? "Not specified",
    birthTime: birth.birthTime ?? "",
    isBirthTimeUnknown: birth.isBirthTimeUnknown ?? false,
  };
}

export type GuestCarryDecision =
  | { action: "none" }
  | { action: "keep-existing" }
  | { action: "pending"; details: PendingGuestDetails };

/**
 * Login ke waqt carry karna hai ya nahi — pure faisla.
 * - guestUserId missing ya login user ke barabar ho -> none
 *   (guest hi login user hai, ya koi guest session hi nahi tha).
 * - guest ke paas dikhane layak details nahi -> none.
 * - login account me pehle se details hain -> keep-existing
 *   (purani details hi rehti hain, guest ki overwrite nahi hoti).
 * - warna -> pending (confirmation screen dikhao, abhi copy mat karo).
 */
export function decideGuestCarry(args: {
  guestUserId: string | null | undefined;
  loginUserId: string;
  guestBirth: GuestBirthDetailsInput | null | undefined;
  loginHasBirth: boolean;
}): GuestCarryDecision {
  if (!args.guestUserId) return { action: "none" };
  if (args.guestUserId === args.loginUserId) return { action: "none" };
  const details = toPendingGuestDetails(args.guestBirth);
  if (!details) return { action: "none" };
  if (args.loginHasBirth) return { action: "keep-existing" };
  return { action: "pending", details };
}
