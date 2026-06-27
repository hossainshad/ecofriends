import "server-only";
import { cookies } from "next/headers";
import crypto from "crypto";

const COOKIE = "ef_admin";

function expectedToken() {
  return crypto
    .createHmac("sha256", process.env.ADMIN_SESSION_SECRET!)
    .update(process.env.ADMIN_PASSWORD!)
    .digest("hex");
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a), bb = Buffer.from(b);
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}

export function checkPassword(input: string) {
  return safeEqual(input, process.env.ADMIN_PASSWORD ?? "");
}

export async function createSession() {
  (await cookies()).set(COOKIE, expectedToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function isAuthed() {
  const token = (await cookies()).get(COOKIE)?.value;
  return !!token && safeEqual(token, expectedToken());
}