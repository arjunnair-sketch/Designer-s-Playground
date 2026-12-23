import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, cookieOptions, keyFor, keyMatches, safeNext, sessionCookie, validSession, type Level } from "@/lib/auth";

// The password popup posts here. On a shared page either password works; elsewhere only the team password.
export async function POST(request: NextRequest) {
  const form = await request.formData();
  const need: Level = form.get("need") === "share" ? "share" : "team";
  const next = safeNext(String(form.get("next") ?? "/"));
  const password = String(form.get("password") ?? "");

  for (const level of need === "share" ? (["team", "share"] as const) : (["team"] as const)) {
    const key = await keyFor(level, password);
    if (!(await keyMatches(level, key))) continue;
    const now = Math.floor(Date.now() / 1000);
    const c = sessionCookie(key, now, now);
    const response = NextResponse.redirect(new URL(next, request.url), 303);
    response.cookies.set(COOKIE[level], c.value, cookieOptions(c.maxAge));
    return response;
  }

  // The share password on a team page: say so, rather than just "wrong".
  const shareOnly = need === "team" && (await keyMatches("share", await keyFor("share", password)));
  const hasShare = need === "team" && (await validSession("share", request.cookies.get(COOKIE.share)?.value, Math.floor(Date.now() / 1000)));
  const back = new URL("/unlock", request.url);
  back.search = `?need=${need}&next=${encodeURIComponent(next)}&error=${shareOnly ? "share" : "1"}${hasShare ? "&has=share" : ""}`;
  return NextResponse.redirect(back, 303);
}
