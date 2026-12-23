import { NextResponse, type NextRequest } from "next/server";
import publicSlugs from "@/generated/public-prototypes.json";
import { COOKIE, cookieOptions, levelFor, sessionCookie, validSession, type Level } from "@/lib/auth";

const PUBLIC = new Set<string>(publicSlugs as string[]);

// Every address needs a password (see lib/auth.ts), except the password popup itself
// and prototypes made public (/p/<name> and their cover). A page that needs one shows
// the popup at the same address; a file that needs one answers 401.
export async function proxy(request: NextRequest) {
  // No password on your own computer (npm run dev).
  if (process.env.NODE_ENV === "development") return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  if (pathname === "/unlock" || pathname === "/api/unlock") return NextResponse.next();
  const publicMatch = pathname.match(/^\/(?:p|covers)\/([a-z0-9-]+)(?:\.[a-z]+)?\/?$/);
  if (publicMatch && PUBLIC.has(publicMatch[1])) return NextResponse.next();

  const now = Math.floor(Date.now() / 1000);
  const need = levelFor(pathname);
  const page = isPage(request);
  const accepted: Level[] = need === "team" ? ["team"] : ["team", "share"];
  for (const level of accepted) {
    const session = await validSession(level, request.cookies.get(COOKIE[level])?.value, now);
    if (!session) continue;
    const response = NextResponse.next();
    // Each page you open restarts the idle clock, up to the session's limit.
    if (page) {
      const c = sessionCookie(session.key, session.issued, now);
      response.cookies.set(COOKIE[level], c.value, cookieOptions(c.maxAge));
    }
    return response;
  }

  if (!page) return new NextResponse("A password is needed.", { status: 401, headers: { "cache-control": "no-store" } });

  const params = new URLSearchParams(search);
  params.delete("_rsc"); // added by the app's own page loads; not part of the address
  const next = pathname + (params.size ? `?${params}` : "");
  const hasShare = need === "team" && (await validSession("share", request.cookies.get(COOKIE.share)?.value, now));
  const url = request.nextUrl.clone();
  url.pathname = "/unlock";
  url.search = `?need=${need}&next=${encodeURIComponent(next)}${hasShare ? "&has=share" : ""}`;
  const response = NextResponse.rewrite(url);
  response.headers.set("cache-control", "no-store");
  return response;
}

/** A page someone opens (in the tab or a frame), or the app loading one, rather than a file a page loads. */
function isPage(request: NextRequest) {
  const dest = request.headers.get("sec-fetch-dest");
  if (dest === "document" || dest === "iframe") return true;
  if (request.headers.get("rsc") === "1") return true;
  return !dest && (request.headers.get("accept") ?? "").includes("text/html");
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
