// Sets one of the playground's two passwords.
//
//   node scripts/set-password.mjs team    # the playground password: opens everything
//   node scripts/set-password.mjs share   # the share password: opens prototype pages and docs only
//
// It makes a new random password, prints it once, and saves only a slow,
// salted hash of it in lib/access.json. The repository is public, so the
// password itself is never written anywhere. Add --type to choose your own
// (at least 14 characters, because the hash is public and could be guessed at).
//
// Then commit lib/access.json and push. The old password stops working, and
// everyone signed in with it is asked again, once the site redeploys.
import { createHash, pbkdf2Sync, randomBytes, randomInt } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

const FILE = join(dirname(fileURLToPath(import.meta.url)), "..", "lib", "access.json");
const ITERATIONS = 310000; // PBKDF2-SHA256, the OWASP figure: each guess at the public hash costs this much
const LEVELS = ["team", "share"];
// No 0/o or 1/l/i, so it can be read out or retyped without mistakes.
const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";

const level = process.argv[2];
if (!LEVELS.includes(level)) {
  console.error("Say which password to set: node scripts/set-password.mjs team|share [--type]");
  process.exit(1);
}

let password;
if (process.argv.includes("--type")) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  password = (await rl.question(`New ${level} password: `)).trim();
  rl.close();
  if ([...password].length < 14) {
    console.error("Use at least 14 characters: its hash is in a public repository, so a short one could be guessed.");
    process.exit(1);
  }
} else {
  password = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("")).join("-");
}

const salt = randomBytes(16).toString("hex");
const key = pbkdf2Sync(password.normalize("NFC"), Buffer.from(salt, "hex"), ITERATIONS, 32, "sha256").toString("hex");
const check = createHash("sha256").update(key).digest("hex");

let access = {};
try {
  access = JSON.parse(readFileSync(FILE, "utf8"));
} catch {
  /* first run */
}
// A hash made with a different strength can't be checked any more: that password must be set again.
if (access.iterations !== ITERATIONS) for (const l of LEVELS) delete access[l];
access.about = "Salted PBKDF2-SHA256 hashes of the playground's two passwords; the passwords are never stored. Change one with: node scripts/set-password.mjs team|share";
access.iterations = ITERATIONS;
access[level] = { salt, check };
writeFileSync(FILE, JSON.stringify({ about: access.about, iterations: access.iterations, team: access.team, share: access.share }, null, 2) + "\n");

console.log(`The ${level} password is now: ${password}`);
console.log("Keep it somewhere safe: it isn't saved anywhere. Commit lib/access.json and push to switch the live site to it.");
