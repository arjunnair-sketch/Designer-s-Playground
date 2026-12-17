import Link from "next/link";
import { repoFileUrl } from "@/lib/site";
import type { Doc } from "@/lib/types";
import { Icon } from "./Icon";

type SideLink = { href: string; label: string; current?: boolean; external?: boolean };

/** A Markdown document from the hub, with a side list of the documents and files beside it. */
export function DocLayout({ doc, side, sideTitle = "In this folder", footer }: { doc: Doc; side?: SideLink[]; sideTitle?: string; footer?: React.ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_256px]">
      <article className="min-w-0">
        <div className="pt-prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
        <p className="mt-12 flex items-center gap-1 text-body-s text-text-secondary">
          <Icon name="description" size={16} />
          <a href={repoFileUrl(doc.hubPath)} target="_blank" rel="noopener noreferrer" className="text-text-brand no-underline hover:underline">
            {doc.hubPath}
          </a>
          <span>in the hub</span>
        </p>
        {footer}
      </article>
      {side && side.length > 1 && (
        <aside className="order-first lg:order-none">
          <nav className="pt-tile flex-col p-2 lg:sticky lg:top-4" aria-label={sideTitle}>
            <p className="px-2 pb-2 pt-1 text-label-m text-text-secondary">{sideTitle}</p>
            <ul className="flex flex-col">
              {side.map((s) => (
                <li key={s.href}>
                  {s.external ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-2 rounded-small px-2 py-2 text-body-m text-text-primary hover:bg-surface-secondary">
                      <span className="min-w-0 break-words">{s.label}</span>
                      <Icon name="open_in_new" size={16} className="text-icon-brand" />
                    </a>
                  ) : (
                    <Link
                      href={s.href}
                      aria-current={s.current ? "page" : undefined}
                      className="block rounded-small px-2 py-2 text-body-m text-text-primary hover:bg-surface-secondary aria-[current=page]:bg-surface-brand aria-[current=page]:text-text-brand"
                    >
                      {s.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}
    </div>
  );
}
