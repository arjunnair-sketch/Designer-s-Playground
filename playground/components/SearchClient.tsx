"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "./Icon";

type Item = { kind: string; title: string; text: string; href: string; external?: boolean };

const ORDER = ["Product", "Prototype", "Variant", "Playbook", "Project", "Project notes", "Video", "Asset", "Assets guide", "Site", "YouTube", "Research"];

function snippet(text: string, words: string[]): string {
  if (!text) return "";
  const lower = text.toLowerCase();
  const at = words.map((w) => lower.indexOf(w)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0;
  const start = Math.max(0, at - 80);
  const end = Math.min(text.length, at + 160);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}

/** Searches every prototype, product, catalog entry and document in the playground. */
export function SearchClient() {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [items, setItems] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setItems)
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    const t = setTimeout(() => router.replace(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : "/search", { scroll: false }), 300);
    return () => clearTimeout(t);
  }, [q, router]);

  const words = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q]);
  const results = useMemo(() => {
    if (!items || !words.length) return [];
    return items
      .map((item) => {
        const title = item.title.toLowerCase();
        const all = `${title} ${item.kind.toLowerCase()} ${item.text.toLowerCase()}`;
        if (!words.every((w) => all.includes(w))) return null;
        const score = words.reduce((s, w) => s + (title.includes(w) ? 10 : 0) + (title.startsWith(w) ? 5 : 0), 0);
        return { item, score };
      })
      .filter((r): r is { item: Item; score: number } => r !== null)
      .sort((a, b) => b.score - a.score || ORDER.indexOf(a.item.kind) - ORDER.indexOf(b.item.kind))
      .slice(0, 60)
      .map((r) => r.item);
  }, [items, words]);

  return (
    <div className="flex flex-col gap-6">
      <div className="pt-field pt-field-lg has-icon max-w-[640px]">
        <Icon name="search" size={20} />
        <input id="search-q" type="search" placeholder=" " value={q} autoFocus onChange={(e) => setQ(e.target.value)} />
        <label htmlFor="search-q">Search prototypes, playbooks, projects and docs</label>
        <fieldset aria-hidden="true">
          <legend>
            <span>Search prototypes, playbooks, projects and docs</span>
          </legend>
        </fieldset>
      </div>

      {failed && <p className="text-body-m text-text-error">The search index didn't load. Reload the page to try again.</p>}
      {!failed && !items && <p className="text-body-m text-text-secondary">Loading…</p>}
      {items && words.length > 0 && (
        <p className="text-label-m text-text-secondary" aria-live="polite">
          {results.length === 0 ? "Nothing matches. Try fewer or different words." : `${results.length}${results.length === 60 ? "+" : ""} results`}
        </p>
      )}

      <ul className="flex flex-col divide-y divide-border-primary">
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
          return (
            <li key={`${r.kind}:${r.href}:${r.title}`}>
              {r.external ? (
                <a href={r.href} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-1 py-4 hover:bg-surface-secondary">
                  {inner}
                </a>
              ) : (
                <Link href={r.href} className="flex flex-col gap-1 py-4 hover:bg-surface-secondary">
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
