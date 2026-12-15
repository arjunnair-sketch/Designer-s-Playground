import { NextResponse, type NextRequest } from "next/server";
import publicSlugs from "@/generated/public-prototypes.json";
import { AUTH_COOKIE, authToken, sameToken } from "@/lib/auth";

const PUBLIC = new Set<string>(publicSlugs as string[]);

// Every page needs the team password, except the sign-in page and the
// prototypes someone has made public (/p/<name> and their cover image).
export async function proxy(request: NextRequest) {
  const password = process.env.PLAYGROUND_PASSWORD;
  if (!password) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  if (pathname === "/login" || pathname === "/api/login") return NextResponse.next();
  const publicMatch = pathname.match(/^\/(?:p|covers)\/([a-z0-9-]+)(?:\.[a-z]+)?\/?$/);
  if (publicMatch && PUBLIC.has(publicMatch[1])) return NextResponse.next();

  const cookie = request.cookies.get(AUTH_COOKIE)?.value ?? "";
  if (cookie && sameToken(cookie, await authToken(password))) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.search = `?next=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
