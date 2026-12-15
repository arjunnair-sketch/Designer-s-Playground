// The playground's shared team password (env PLAYGROUND_PASSWORD).
// Without it, as when you run it on your own computer, everything is open.
// It is one password for the whole team, not per-person accounts.

export const AUTH_COOKIE = "petpooja_playground";

/** The cookie value for a password: a SHA-256 hash, so the cookie never holds the password itself. */
export async function authToken(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(`petpooja-playground:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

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
