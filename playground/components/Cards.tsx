import Link from "next/link";
import type { Folder } from "@/lib/folders";
import { entryLink, productName, TYPE_LABEL, whereText } from "@/lib/hub";
import { productIcon } from "@/lib/products";
import type { CatalogEntry, Prototype } from "@/lib/types";
import { FolderIcon } from "./FolderIcon";
import { Icon } from "./Icon";
import { LiveThumb } from "./LiveThumb";

export function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

/** A folder on the home page: the drawing, its name, and how much is inside. */
export function FolderTile({ folder }: { folder: Folder }) {
  return (
    <Link href={folder.href} className="group flex w-[152px] flex-col items-center gap-3 rounded-large p-2 text-center">
      <FolderIcon papers={folder.papers} />
      <span className="flex flex-col">
        <span className="text-title-s text-text-primary">{folder.name}</span>
        <span className="text-label-m text-text-secondary">{folder.count}</span>
      </span>
    </Link>
  );
}

/** A prototype in a folder: its live preview, name and one line on it. Variants say what they're a variant of. */
export function PrototypeCard({ p, originalTitle }: { p: Prototype; originalTitle?: string }) {
  return (
    <Link href={`/prototypes/${p.slug}`} className="pt-tile flex-col overflow-hidden">
      <div className="relative h-[200px] shrink-0 overflow-hidden border-b border-border-primary bg-surface-tertiary">
        <LiveThumb p={p} />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        {p.variantOf && <span className="text-label-m text-text-brand">Variant of {originalTitle ?? p.variantOf}</span>}
        <h3 className="text-title-m">{p.title}</h3>
        <p className="line-clamp-2 text-body-m text-text-secondary">{p.variantOf ? p.variantNote : p.summary}</p>
        {(p.public || p.status === "hidden") && (
          <div className="mt-1 flex gap-1">
            {p.public && <span className="pt-badge">Public link</span>}
            {p.status === "hidden" && <span className="pt-badge">Hidden</span>}
          </div>
        )}
      </div>
    </Link>
  );
}

/** A document in the Docs folder, drawn as a page with its title on it. */
export function DocCard({ href, kind, title, summary, meta }: { href: string; kind: string; title: string; summary: string; meta?: string }) {
  return (
    <Link href={href} className="pt-tile flex-col overflow-hidden">
      <div className="relative h-[136px] shrink-0 overflow-hidden border-b border-border-primary bg-surface-tertiary" aria-hidden="true">
        <div className="absolute left-1/2 top-6 w-[176px] -translate-x-1/2 -rotate-1 rounded-[4px] border border-[var(--paper-line)] bg-[var(--paper)] px-3 pb-8 pt-3">
          <p className="line-clamp-2 text-label-s font-semibold text-[var(--paper-ink)]">{title}</p>
          <div className="mt-2 flex flex-col gap-1">
            {[100, 92, 96, 70, 88, 94].map((w, i) => (
              <span key={i} className="block h-1 rounded-round bg-[var(--paper-line)]" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-label-m text-text-secondary">{kind}</span>
        <h3 className="text-title-m">{title}</h3>
        {summary && <p className="line-clamp-2 text-body-m text-text-secondary">{summary}</p>}
        {meta && <p className="mt-auto pt-2 text-label-m text-text-secondary">{meta}</p>}
      </div>
    </Link>
  );
}

/** An entry from the hub's catalog: what it is, when to use it, and where it lives. */
export function EntryCard({ e }: { e: CatalogEntry }) {
  const link = entryLink(e);
  const where = whereText(e);
  const body = (
    <>
      <div className="flex items-center gap-2">
        <span className="text-label-m text-text-secondary">{TYPE_LABEL[e.type] ?? e.type}</span>
        {e.status && <span className="pt-badge">{e.status}</span>}
      </div>
      <h3 className="text-title-m">
        {e.title}
        {link?.external && <Icon name="open_in_new" size={16} className="ml-1 align-[-2px] text-icon-brand" />}
      </h3>
      <p className="line-clamp-3 text-body-m text-text-secondary">{e.summary}</p>
      {e.useWhen && (
        <p className="line-clamp-3 text-body-s">
          <span className="text-text-secondary">Use it for: </span>
          {e.useWhen}
        </p>
      )}
      {where && (
        <p className="mt-auto flex items-start gap-1 pt-2 text-body-s text-text-secondary">
          <Icon name="location_on" size={16} className="mt-0.5" />
          <span className="min-w-0 break-words">{where}</span>
        </p>
      )}
    </>
  );
  const cls = "pt-tile flex flex-col gap-2 p-4";
  if (!link) return <div className={cls}>{body}</div>;
  if (link.external)
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {body}
      </a>
    );
  return (
    <Link href={link.href} className={cls}>
      {body}
    </Link>
  );
}

/** Products as chips that lead to each product's folder. Not for use inside another link. */
export function ProductChips({ ids }: { ids: string[] }) {
  if (!ids.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {ids.map((id) => (
        <Link key={id} href={`/products/${id}`} className="pt-chip pt-chip-sm">
          <Icon name={productIcon(id)} size={16} />
          {productName(id)}
        </Link>
      ))}
    </div>
  );
}
