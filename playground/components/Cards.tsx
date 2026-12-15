import Link from "next/link";
import { entryLink, productName, TYPE_LABEL, whereText } from "@/lib/hub";
import { productIcon } from "@/lib/products";
import type { CatalogEntry, Prototype } from "@/lib/types";
import { Icon } from "./Icon";

export const FRAME_LABEL: Record<Prototype["frame"], string> = {
  phone: "Phone",
  tablet: "Tablet",
  desktop: "Desktop",
  full: "Full screen",
};

export function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

/** A folder on the home page or the products page: icon, name, one line, a count. */
export function FolderCard({ href, icon, title, text, count }: { href: string; icon: string; title: string; text: string; count?: number | string }) {
  return (
    <Link href={href} className="pt-card flex items-start gap-4 p-4">
      <Icon name={icon} size={24} className="mt-0.5 text-icon-brand" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-title-m">{title}</h3>
          {count !== undefined && <span className="text-label-m text-text-secondary">{count}</span>}
        </div>
        <p className="text-body-s text-text-secondary">{text}</p>
      </div>
    </Link>
  );
}

/** A prototype in the gallery. Its variants are counted, not shown as separate cards. */
export function PrototypeCard({ p, variants = 0 }: { p: Prototype; variants?: number }) {
  const icon = p.products[0] ? productIcon(p.products[0]) : "deployed_code";
  return (
    <Link href={`/prototypes/${p.slug}`} className="pt-card flex flex-col overflow-hidden">
      <div className="aspect-[16/9] border-b border-border-primary bg-surface-secondary">
        {p.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.cover} alt="" className="size-full object-cover" />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2">
            <Icon name={icon} size={24} className="text-icon-brand" />
            <span className="text-label-m text-text-secondary">
              {p.kind === "code" ? `${FRAME_LABEL[p.frame]} prototype` : p.kind === "embed" ? "Embedded from elsewhere" : "Opens elsewhere"}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {(p.variantOf || p.public || variants > 0 || p.status === "hidden") && (
          <div className="flex flex-wrap gap-1">
            {p.variantOf && <span className="pt-badge pt-badge-brand">Variant</span>}
            {variants > 0 && <span className="pt-badge pt-badge-brand">{variants === 1 ? "1 variant" : `${variants} variants`}</span>}
            {p.public && <span className="pt-badge">Public link</span>}
            {p.status === "hidden" && <span className="pt-badge">Hidden</span>}
          </div>
        )}
        <h3 className="text-title-m">{p.title}</h3>
        <p className="line-clamp-2 text-body-s text-text-secondary">{p.summary}</p>
        <p className="mt-auto pt-2 text-label-m text-text-secondary">{p.products.length ? p.products.map(productName).join(" · ") : "Not tied to one product"}</p>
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
      <p className="text-body-s text-text-secondary">{e.summary}</p>
      {e.useWhen && (
        <p className="text-body-s">
          <span className="text-text-secondary">Use it for: </span>
          {e.useWhen}
        </p>
      )}
      {(where || e.products.length > 0) && (
        <div className="mt-auto flex flex-col gap-1 pt-2 text-body-s text-text-secondary">
          {e.products.length > 0 && <span>{e.products.map(productName).join(" · ")}</span>}
          {where && (
            <span className="flex items-start gap-1">
              <Icon name="location_on" size={16} className="mt-0.5" />
              <span className="min-w-0 break-words">{where}</span>
            </span>
          )}
        </div>
      )}
    </>
  );
  const cls = "pt-card flex flex-col gap-2 p-4";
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

/** Products as chips that lead to each product's page. Not for use inside another link. */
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
