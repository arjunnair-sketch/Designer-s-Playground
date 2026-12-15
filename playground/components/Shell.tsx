import Link from "next/link";
import { SITE } from "@/lib/site";
import { Icon } from "./Icon";
import { NavTabs } from "./NavTabs";

/** The frame around every gallery page: name, sections, search, and the page itself. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-border-primary bg-surface-primary">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-4 md:px-8">
          <Link href="/" className="text-title-l text-text-primary no-underline">
            <span className="text-text-brand">Petpooja</span> Playground
          </Link>
          <Link href="/search" className="pt-btn pt-btn-outline pt-btn-sm ml-auto" aria-label="Search the playground">
            <Icon name="search" size={18} />
            <span className="hidden sm:inline">Search</span>
          </Link>
        </div>
        <div className="mx-auto max-w-[1200px] px-2 md:px-6">
          <NavTabs />
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-16 pt-8 md:px-8">{children}</main>
      <footer className="border-t border-border-primary">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-6 text-body-s text-text-secondary md:px-8">
          <span>{SITE.name} · built on Pantheon</span>
          <a href={SITE.repo} target="_blank" rel="noopener noreferrer" className="text-text-brand no-underline hover:underline">
            Source on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}

/** Page title block: an optional way back, the title, and one line on what the page is for. */
export function PageHeader({
  title,
  description,
  back,
  children,
}: {
  title: string;
  description?: string;
  back?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-2">
      {back && (
        <Link href={back.href} className="pt-btn pt-btn-text pt-btn-xs -ml-3 self-start">
          <Icon name="arrow_back" size={16} />
          {back.label}
        </Link>
      )}
      <h1 className="text-display-m text-balance">{title}</h1>
      {description && <p className="max-w-[720px] text-body-l text-text-secondary">{description}</p>}
      {children}
    </div>
  );
}

/** A section heading inside a page, with an optional link at the right. */
export function SectionTitle({ title, action }: { title: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <h2 className="text-title-l">{title}</h2>
      {action && (
        <Link href={action.href} className="pt-btn pt-btn-text pt-btn-sm">
          {action.label}
          <Icon name="chevron_right" size={18} />
        </Link>
      )}
    </div>
  );
}

/** What to show when a list is empty: what's missing, and how to add it. */
export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="pt-card flex flex-col gap-1 p-6">
      <p className="text-title-s">{title}</p>
      <p className="text-body-m text-text-secondary">{text}</p>
    </div>
  );
}
