"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "./Icon";

type Item = { kind: string; title: string; text: string; href: string; external?: boolean };

const ORDER = ["Product", "Prototype", "Variant", "Playbook", "Project", "Project notes", "Video", "Asset", "Assets guide", "Site", "YouTube", "Research"];
let indexPromise: Promise<Item[]> | null = null;
const loadIndex = () =>
  (indexPromise ??= fetch("/search-index.json").then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json() as Promise<Item[]>;
  }));

function snippet(text: string, words: string[]) {
  if (!text) return "";
  const lower = text.toLowerCase();
  const at = words.map((w) => lower.indexOf(w)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0;
  const start = Math.max(0, at - 80);
  const end = Math.min(text.length, at + 160);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}

/**
 * The home page's search: type and the folders give way to results from every
 * folder at once, documents' full text included. Clear it and the folders return.
 */
export function HomeSearch({ children }: { children: React.ReactNode }) {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [items, setItems] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);
  const words = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q]);

  useEffect(() => {
    if (!words.length || items) return;
    loadIndex().then(setItems, () => setFailed(true));
  }, [words.length, items]);

  useEffect(() => {
    const t = setTimeout(() => router.replace(q.trim() ? `/?q=${encodeURIComponent(q.trim())}` : "/", { scroll: false }), 300);
    return () => clearTimeout(t);
  }, [q, router]);

  const results = useMemo(() => {
    if (!items || !words.length) return [];
    return items
      .map((item) => {
        const title = item.title.toLowerCase();
        const all = `${title} ${item.kind.toLowerCase()} ${item.text.toLowerCase()}`;
        if (!words.every((w) => all.includes(w))) return null;
        return { item, score: words.reduce((s, w) => s + (title.includes(w) ? 10 : 0) + (title.startsWith(w) ? 5 : 0), 0) };
      })
      .filter((r): r is { item: Item; score: number } => r !== null)
      .sort((a, b) => b.score - a.score || ORDER.indexOf(a.item.kind) - ORDER.indexOf(b.item.kind))
      .slice(0, 60)
      .map((r) => r.item);
  }, [items, words]);

  return (
    <div className="flex flex-col gap-10">
      <div className="pt-field pt-field-lg has-icon" role="search">
        <Icon name="search" size={20} />
        <input id="playground-search" type="search" placeholder=" " autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
        <label htmlFor="playground-search">Search prototypes and docs</label>
        <fieldset aria-hidden="true">
          <legend>
            <span>Search prototypes and docs</span>
          </legend>
        </fieldset>
      </div>

      {!words.length ? (
        children
      ) : (
        <section aria-label="Search results" className="flex flex-col gap-4">
          {failed && <p className="text-body-m text-text-error">The search didn&apos;t load. Reload the page to try again.</p>}
          {!failed && !items && <p className="text-body-m text-text-secondary">Searching…</p>}
          {items && (
            <p className="text-label-m text-text-secondary" aria-live="polite">
              {results.length === 0 ? "Nothing matches. Try fewer or different words." : `${results.length}${results.length === 60 ? "+" : ""} results`}
            </p>
          )}
          <ul className="flex flex-col gap-2">
            {results.map((r) => {
              const inner = (
                <>
                  <span className="text-label-m text-text-secondary">{r.kind}</span>
                  <span className="text-title-m text-text-primary">
                    {r.title}
                    {r.external && <Icon name="open_in_new" size={16} className="ml-1 align-[-2px] text-icon-brand" />}
                  </span>
                  {r.text && <span className="text-body-s text-text-secondary">{snippet(r.text, words)}</span>}
                </>
              );
              const cls = "pt-tile flex-col gap-1 px-4 py-3";
              return (
                <li key={`${r.kind}:${r.href}:${r.title}`}>
                  {r.external ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <Link href={r.href} className={cls}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
