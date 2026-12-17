import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { DeviceViewer } from "@/components/DeviceViewer";
import { Icon } from "@/components/Icon";
import { TopBar } from "@/components/Shell";
import { folderOf } from "@/lib/folders";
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
  const folder = folderOf(p);
  const family = familyOf(p);
  const original = family[0];
  const src = p.kind === "code" ? `/prototypes/${p.slug}/view` : p.url;
  const host = p.kind === "embed" && p.url.startsWith("https://") ? new URL(p.url).host : "";

  const footer = (
    <div className="flex flex-col items-center gap-2 px-4 text-center">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {p.kind !== "link" && (
          <a href={src} target="_blank" rel="noopener noreferrer" className="pt-btn pt-btn-text pt-btn-sm text-text-primary">
            <Icon name="open_in_new" size={18} />
            Open full screen
          </a>
        )}
        {family.length > 1 && (
          <nav aria-label="Versions" className="flex flex-wrap items-center gap-2">
            {family.map((f) => (
              <Link key={f.slug} href={`/prototypes/${f.slug}`} className="pt-chip pt-chip-sm" aria-current={f.slug === p.slug ? "page" : undefined}>
                {f.variantOf ? f.title : "Original"}
                {f.status === "hidden" && " (hidden)"}
              </Link>
            ))}
          </nav>
        )}
        {p.public && <CopyLinkButton path={`/p/${p.slug}`} />}
      </div>
      {p.variantOf && (
        <p className="max-w-[640px] text-body-s text-text-secondary">
          Variant of {original.title}: {p.variantNote}
        </p>
      )}
      {host && <p className="text-body-s text-text-secondary">Shown from {host}. If it stays blank, open it full screen.</p>}
    </div>
  );

  return (
    <div className="flex h-dvh flex-col">
      <TopBar crumbs={[{ href: "/", label: "Playground" }, { href: folder.href, label: folder.name }, { label: p.title }]} />
      <main className="mx-auto flex min-h-0 w-full max-w-[1600px] flex-1 flex-col items-center px-4 pb-4">
        {p.kind === "link" ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <div className="pt-tile flex max-w-[480px] flex-col gap-4 p-6">
              <h2 className="text-title-l">This prototype lives elsewhere</h2>
              <p className="text-body-m text-text-secondary">{p.summary}</p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="pt-btn pt-btn-primary self-start">
                Open it
                <Icon name="open_in_new" size={20} />
              </a>
            </div>
            {footer}
          </div>
        ) : (
          <DeviceViewer src={src} title={p.title} frame={p.frame} footer={footer} />
        )}
      </main>
    </div>
  );
}
