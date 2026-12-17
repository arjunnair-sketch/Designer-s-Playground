import Link from "next/link";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";

export type Crumb = { href?: string; label: string };

/** The bar on every page but home: back, where you are (Pantheon has no breadcrumb, so it's composed from links and icons), and the theme switch. */
export function TopBar({ crumbs, actions }: { crumbs: Crumb[]; actions?: React.ReactNode }) {
  const parent = crumbs[crumbs.length - 2] ?? { href: "/", label: "Playground" };
  return (
    <header className="mx-auto flex h-16 w-full max-w-[1008px] shrink-0 items-center gap-2 px-4">
      <Link
        href={parent.href ?? "/"}
        aria-label={`Back to ${parent.label}`}
        title={`Back to ${parent.label}`}
        className="pt-btn pt-btn-sm pt-btn-icon -ml-2 bg-transparent text-icon-primary hover:bg-surface-tertiary"
      >
        <Icon name="arrow_back" size={20} />
      </Link>
      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol className="flex min-w-0 items-center gap-1 text-body-m">
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1;
            return (
              <li key={`${i}-${c.label}`} className={`min-w-0 items-center gap-1 ${last ? "flex" : "hidden shrink-0 sm:flex"}`}>
                {i > 0 && <Icon name="chevron_right" size={16} className="hidden text-text-tertiary sm:inline-block" />}
                {last || !c.href ? (
                  <span aria-current={last ? "page" : undefined} className="truncate text-text-primary">
                    {c.label}
                  </span>
                ) : (
                  <Link href={c.href} className="text-text-secondary hover:text-text-primary">
                    {c.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      {actions}
      <ThemeToggle />
    </header>
  );
}

/** Every page but home: the top bar, then the page in a centred column. */
export function Page({ crumbs, children }: { crumbs: Crumb[]; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <TopBar crumbs={crumbs} />
      <main className="mx-auto w-full max-w-[1008px] px-4 pb-16">{children}</main>
    </div>
  );
}

/** A document page's title and lead. */
export function PageTitle({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 mt-4 flex flex-col gap-2">
      <h1 className="text-display-m text-balance">{title}</h1>
      {description && <p className="max-w-[720px] text-body-l text-text-secondary">{description}</p>}
      {children}
    </div>
  );
}

/** A heading for a group of cards inside a folder. */
export function SectionTitle({ title, id, first = false }: { title: string; id?: string; first?: boolean }) {
  return (
    <h2 id={id} className={`mb-4 scroll-mt-4 text-title-l ${first ? "mt-8" : "mt-12"}`}>
      {title}
    </h2>
  );
}

/** What to show when a folder or group is empty: what's missing, and how to add it. */
export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="pt-tile flex flex-col gap-1 p-6">
      <p className="text-title-s">{title}</p>
      <p className="max-w-[640px] text-body-m text-text-secondary">{text}</p>
    </div>
  );
}
