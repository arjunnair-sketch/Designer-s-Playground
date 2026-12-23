import type { Metadata } from "next";
import { Banner } from "@/components/Banner";
import { Icon } from "@/components/Icon";
import { TextField } from "@/components/TextField";
import { IDLE_SECONDS, MAX_SECONDS, safeNext } from "@/lib/auth";

export const metadata: Metadata = { title: "Password needed", robots: { index: false, follow: false } };

type Search = Promise<{ need?: string; next?: string; error?: string; has?: string }>;

// The password popup. proxy.ts shows it at the address someone opened, so after the
// password they land where they meant to go. A Pantheon Pop Up over the playground's banner.
export default async function Unlock({ searchParams }: { searchParams: Search }) {
  const { need, next, error, has } = await searchParams;
  const share = need === "share";
  const title = share ? "Enter the password to view this" : "Enter the playground password";
  const text = share
    ? "This prototype or document is shared with a password. Use the one that came with the link."
    : has === "share"
      ? "Your password opens the prototypes and documents shared with you. The rest of the playground needs the playground password."
      : "The Petpooja Playground is for the design team. Ask the design lead for the password.";
  const problem =
    error === "share"
      ? "That's the password for shared links. The rest of the playground needs the playground password."
      : error
        ? "That password didn't work. Check it and try again."
        : "";

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none mx-auto w-full max-w-[1008px] select-none px-4 pt-3 opacity-60 blur-[2px]">
        <Banner title="Playground" name="home" tall />
      </div>
      {/* The scrim behind a Pop Up */}
      <div aria-hidden="true" className="fixed inset-0 bg-[rgba(0,0,0,0.48)]" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <form
          method="post"
          action="/api/unlock"
          role="dialog"
          aria-modal="true"
          aria-labelledby="unlock-title"
          aria-describedby="unlock-text"
          className="flex w-full max-w-[440px] flex-col gap-4 rounded-large border border-border-primary bg-surface-primary p-6 shadow-elevation-3"
        >
          <span className="flex size-12 items-center justify-center rounded-round bg-surface-brand text-icon-brand">
            <Icon name="lock" size={24} filled />
          </span>
          <div className="flex flex-col gap-1">
            <h1 id="unlock-title" className="text-title-l">
              {title}
            </h1>
            <p id="unlock-text" className="text-body-m text-text-secondary">
              {text}
            </p>
          </div>
          <input type="hidden" name="need" value={share ? "share" : "team"} />
          <input type="hidden" name="next" value={safeNext(next)} />
          <div className="flex flex-col gap-1">
            <TextField name="password" type="password" label="Password" autoComplete="current-password" autoFocus required large error={Boolean(problem)} />
            {problem && (
              <p className="px-4 text-body-s text-text-error" role="alert">
                {problem}
              </p>
            )}
          </div>
          <button type="submit" className="pt-btn pt-btn-primary pt-btn-lg">
            Open
            <Icon name="arrow_forward" size={24} />
          </button>
          <p className="text-body-s text-text-secondary">
            You stay signed in on this device until {IDLE_SECONDS / 3600} hours pass without use, and for {MAX_SECONDS / 3600} hours at most.
          </p>
        </form>
      </div>
    </div>
  );
}
