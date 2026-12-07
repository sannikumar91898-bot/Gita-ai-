// lib/guest-carry.test.ts
// #4 Option A — pure carry faislon ke test (bina DB ke).
// Run: npm run test:guest-carry
import test from "node:test";
import assert from "node:assert/strict";
import {
  decideGuestCarry,
  toPendingGuestDetails,
  GUEST_CARRY_COOKIE,
  GUEST_CARRY_COOKIE_MAX_AGE_SECONDS,
  type GuestBirthDetailsInput,
} from "./guest-carry";

const GUEST_ID = "11111111-1111-1111-1111-111111111111";
const LOGIN_ID = "22222222-2222-2222-2222-222222222222";

const fullBirth: GuestBirthDetailsInput = {
  name: "Ram",
  gender: "Male",
  dob: "1990-05-14",
  birthTime: "08:30",
  birthPlace: "Vaishali, Bihar",
  isBirthTimeUnknown: false,
  lat: 25.99,
  lng: 85.13,
  timeZone: "Asia/Kolkata",
  consent: true,
};

test("guest ke paas poori details hon aur login par kuch na ho -> pending", () => {
  const d = decideGuestCarry({
    guestUserId: GUEST_ID,
    loginUserId: LOGIN_ID,
    guestBirth: fullBirth,
    loginHasBirth: false,
  });
  assert.equal(d.action, "pending");
  if (d.action === "pending") {
    assert.equal(d.details.name, "Ram");
    assert.equal(d.details.dob, "1990-05-14");
    assert.equal(d.details.birthPlace, "Vaishali, Bihar");
    // lat/lng client ko kabhi nahi bhejte
    assert.equal("lat" in d.details, false);
    assert.equal("lng" in d.details, false);
  }
});

test("login account me pehle se details hon -> keep-existing (overwrite nahi)", () => {
  const d = decideGuestCarry({
    guestUserId: GUEST_ID,
    loginUserId: LOGIN_ID,
    guestBirth: fullBirth,
    loginHasBirth: true,
  });
  assert.equal(d.action, "keep-existing");
});

test("guest session hi nahi tha -> none", () => {
  assert.equal(
    decideGuestCarry({
      guestUserId: null,
      loginUserId: LOGIN_ID,
      guestBirth: fullBirth,
      loginHasBirth: false,
    }).action,
    "none"
  );
});

test("guest hi login user hai (legacy upgrade row) -> none, khud par copy nahi", () => {
  assert.equal(
    decideGuestCarry({
      guestUserId: LOGIN_ID,
      loginUserId: LOGIN_ID,
      guestBirth: fullBirth,
      loginHasBirth: false,
    }).action,
    "none"
  );
});

test("guest ke paas details hi nahi (onboarding adhoora) -> none", () => {
  assert.equal(
    decideGuestCarry({
      guestUserId: GUEST_ID,
      loginUserId: LOGIN_ID,
      guestBirth: null,
      loginHasBirth: false,
    }).action,
    "none"
  );
});

test("naam / DOB / birth place me se kuch missing ho -> none", () => {
  for (const patch of [
    { name: null },
    { dob: null },
    { birthPlace: null },
    { name: "" },
  ]) {
    assert.equal(
      toPendingGuestDetails({ ...fullBirth, ...patch }),
      null,
      JSON.stringify(patch)
    );
  }
});

test("pending details me sirf display fields hote hain", () => {
  const p = toPendingGuestDetails(fullBirth);
  assert.deepEqual(Object.keys(p ?? {}).sort(), [
    "birthPlace",
    "birthTime",
    "dob",
    "gender",
    "isBirthTimeUnknown",
    "name",
  ]);
});

test("carry cookie naam aur expiry sane hain", () => {
  assert.equal(GUEST_CARRY_COOKIE, "gita_guest_carry");
  assert.equal(GUEST_CARRY_COOKIE_MAX_AGE_SECONDS, 900);
});
