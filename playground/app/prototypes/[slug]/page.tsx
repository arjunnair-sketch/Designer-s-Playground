import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductChips } from "@/components/Cards";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { FrameViewer } from "@/components/FrameViewer";
import { Icon } from "@/components/Icon";
import { familyOf, prototypeBySlug, prototypes } from "@/lib/hub";

export const dynamicParams = false;

export function generateStaticParams() {
  return prototypes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = prototypeBySlug(slug);
  return { title: p?.title ?? "Prototype", description: p?.summary };
}

export default async function PrototypePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = prototypeBySlug(slug);
  if (!p) notFound();
  const family = familyOf(p);
  const original = family[0];
  const src = p.kind === "code" ? `/prototypes/${p.slug}/view` : p.url;
  const host = p.kind === "embed" && p.url.startsWith("https://") ? new URL(p.url).host : "";

  return (
    <div className="flex h-dvh flex-col">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border-primary bg-surface-primary px-4 py-2">
        <Link href="/prototypes" className="pt-btn pt-btn-text pt-btn-sm -ml-2">
          <Icon name="arrow_back" size={18} />
          Playground
        </Link>
        <div className="flex min-w-0 flex-1 basis-[240px] flex-col">
          <h1 className="truncate text-title-m">{p.title}</h1>
          <p className="truncate text-body-s text-text-secondary" title={p.variantOf ? p.variantNote : p.summary}>
            {p.variantOf ? `Variant of ${original.title}: ${p.variantNote}` : p.summary}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {p.public && <CopyLinkButton path={`/p/${p.slug}`} />}
          {p.kind !== "link" && (
            <a href={src} target="_blank" rel="noopener noreferrer" className="pt-btn pt-btn-outline pt-btn-sm">
              <Icon name="open_in_new" size={18} />
              Open alone
            </a>
          )}
        </div>
      </header>

      {p.kind === "link" ? (
        <div className="flex flex-1 items-center justify-center bg-surface-secondary p-6">
          <div className="pt-card flex max-w-[480px] flex-col gap-4 p-6">
            <h2 className="text-title-l">This prototype lives elsewhere</h2>
            <p className="text-body-m text-text-secondary">{p.summary}</p>
            <ProductChips ids={p.products} />
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="pt-btn pt-btn-primary self-start">
              Open it
              <Icon name="open_in_new" size={20} />
            </a>
          </div>
        </div>
      ) : (
        <FrameViewer
          src={src}
          title={p.title}
          defaultFrame={p.frame}
          extra={
            <>
              {family.length > 1 && (
                <nav aria-label="Versions" className="flex flex-wrap items-center gap-2">
                  <span className="text-label-m text-text-secondary">Versions</span>
                  {family.map((f) => (
                    <Link key={f.slug} href={`/prototypes/${f.slug}`} className="pt-chip pt-chip-sm" aria-current={f.slug === p.slug ? "page" : undefined}>
                      {f.variantOf ? f.title : "Original"}
                      {f.status === "hidden" && " (hidden)"}
                    </Link>
                  ))}
                </nav>
              )}
              {host && <span className="text-body-s text-text-secondary">From {host}. If it stays blank, use Open alone.</span>}
              <div className="ml-auto">
                <ProductChips ids={p.products} />
              </div>
            </>
          }
        />
      )}
    </div>
  );
}
