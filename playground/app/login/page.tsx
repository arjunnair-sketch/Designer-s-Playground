import type { Metadata } from "next";
import { TextField } from "@/components/TextField";
import { safeNext } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return (
    <main className="flex min-h-dvh items-center justify-center bg-surface-secondary px-4 py-12">
      <form method="post" action="/api/login" className="pt-card flex w-full max-w-[400px] flex-col gap-6 p-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-title-l">
            <span className="text-text-brand">Petpooja</span> Playground
          </h1>
          <p className="text-body-m text-text-secondary">Enter the team password. Ask the design lead if you don&apos;t have it.</p>
        </div>
        <input type="hidden" name="next" value={safeNext(next)} />
        <div className="flex flex-col gap-1">
          <TextField name="password" type="password" label="Password" autoComplete="current-password" autoFocus required error={Boolean(error)} />
          {error && (
            <p className="px-4 text-body-s text-text-error" role="alert">
              That password didn&apos;t work. Check it and try again.
            </p>
          )}
        </div>
        <button type="submit" className="pt-btn pt-btn-primary">
          Open the playground
        </button>
      </form>
    </main>
  );
}
