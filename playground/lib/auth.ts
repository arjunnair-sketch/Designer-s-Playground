// The playground's two passwords.
// - team: the playground password. It opens everything.
// - share: for people outside the team. It opens prototype pages, the files they load,
//   and the hub's Markdown docs. Anything else asks for the team password.
// Only salted PBKDF2 hashes live in lib/access.json (the repository is public).
// Change a password with: node scripts/set-password.mjs team|share
// A session ends after IDLE_SECONDS without use, and always MAX_SECONDS after signing in.
import access from "./access.json";

export type Level = "team" | "share";

export const COOKIE: Record<Level, string> = { team: "pp_team", share: "pp_share" };
export const IDLE_SECONDS = 2 * 60 * 60;
export const MAX_SECONDS = 12 * 60 * 60;

/** What the share password opens. Everything not listed needs the team password. */
const SHARE_PATHS = [
  /^\/prototypes\/[a-z0-9-]+(\/view)?\/?$/, // one prototype, and the frame it runs in
  /^\/static\//, // pages and files that embed prototypes load
  /^\/covers\//, // prototype cover images
  /^\/docs\/?$/, // the list of Markdown docs
  /^\/(playbooks|projects|research)(\/|$)/, // the Markdown docs themselves
  /^\/hub\/assets\//, // images the docs show
];
export const levelFor = (pathname: string): Level => (SHARE_PATHS.some((r) => r.test(pathname)) ? "share" : "team");

const toHex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (hex: string) => new Uint8Array((hex.match(/../g) ?? []).map((b) => parseInt(b, 16)));
const sha256 = async (text: string) => toHex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));

/** The session key for a password: slow to work out, so guessing at the public hash is impractical. */
export async function keyFor(level: Level, password: string): Promise<string> {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.normalize("NFC")), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: fromHex(access[level].salt), iterations: access.iterations }, base, 256);
  return toHex(bits);
}

export async function keyMatches(level: Level, key: string): Promise<boolean> {
  return /^[0-9a-f]{64}$/.test(key) && sameToken(await sha256(key), access[level].check);
}

/** The cookie for a session: its key, when it began and when it ends if nothing happens. */
export function sessionCookie(key: string, issued: number, now: number) {
  const expires = Math.min(now + IDLE_SECONDS, issued + MAX_SECONDS);
  return { value: `${key}.${issued}.${expires}`, maxAge: Math.max(0, expires - now) };
}

/** A session cookie that is still good, or null. */
export async function validSession(level: Level, cookie: string | undefined, now: number) {
  const m = cookie?.match(/^([0-9a-f]{64})\.(\d+)\.(\d+)$/);
  if (!m) return null;
  const [key, issued, expires] = [m[1], Number(m[2]), Number(m[3])];
  if (now >= expires || now >= issued + MAX_SECONDS || issued > now + 60) return null;
  return (await keyMatches(level, key)) ? { key, issued } : null;
}

export const cookieOptions = (maxAge: number) => ({ httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/", maxAge });

/** Compares two tokens without stopping at the first difference. */
export function sameToken(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Only same-site paths are allowed as the page to return to after signing in. */
export function safeNext(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return "/";
  return next;
}
