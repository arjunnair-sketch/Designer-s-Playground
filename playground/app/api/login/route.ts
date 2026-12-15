import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, authToken, safeNext, sameToken } from "@/lib/auth";

const THIRTY_DAYS = 60 * 60 * 24 * 30;

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const next = safeNext(String(form.get("next") ?? "/"));
  const expected = process.env.PLAYGROUND_PASSWORD;
  if (!expected) return NextResponse.redirect(new URL(next, request.url), 303);

  const token = await authToken(expected);
  const given = await authToken(String(form.get("password") ?? ""));
  if (!sameToken(given, token)) {
    return NextResponse.redirect(new URL(`/login?error=1&next=${encodeURIComponent(next)}`, request.url), 303);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.set(AUTH_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: THIRTY_DAYS,
  });
  return response;
}
