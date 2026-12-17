import type { Metadata } from "next";
import Link from "next/link";
import { Banner } from "@/components/Banner";
import { CardGrid, EntryCard } from "@/components/Cards";
import { Icon } from "@/components/Icon";
import { Page, SectionTitle } from "@/components/Shell";
import { designSystemEntries } from "@/lib/folders";
import { assets, docByRoute, whereText } from "@/lib/hub";
import type { AssetFile } from "@/lib/types";

export const metadata: Metadata = { title: "Design system" };

// Asset previews sit on white paper in both themes, so dark logos stay visible.
function Preview({ file, fontFamily }: { file: AssetFile; fontFamily?: string }) {
  switch (file.kind) {
    case "image":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={file.url} alt={file.name} className="max-h-full max-w-full object-contain" loading="lazy" />;
    case "video":
      return <video src={file.url} controls muted playsInline preload="metadata" className="max-h-full max-w-full" />;
    case "audio":
      return <audio src={file.url} controls preload="none" className="w-full" />;
    case "font":
      return (
        <span className="text-display-m text-[var(--paper-ink)]" style={{ fontFamily, fontStyle: /italic/i.test(file.name) ? "italic" : "normal" }}>
          Aa Bb 123 ₹
        </span>
      );
    default:
      return <Icon name="draft" size={24} className="text-icon-brand" />;
  }
}

export default function DesignSystemFolder() {
  const entries = designSystemEntries();
  // The storybook has its own card above, so it isn't listed twice.
  const pantheon = entries.filter((e) => e.type !== "asset" && e.route !== "/design-system/storybook");
  const assetEntries = entries.filter((e) => e.type === "asset");
  const guide = docByRoute("/design-system");
  const fonts = assets.filter((a) => a.kind === "font");
  const fontFamily = (a: AssetFile) => `asset-font-${fonts.indexOf(a)}`;

  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { label: "Design system" }]}>
      {fonts.length > 0 && <style>{fonts.map((a) => `@font-face{font-family:"${fontFamily(a)}";src:url("${a.url}") format("woff2");font-display:swap}`).join("")}</style>}
      <Banner title="Design system" name="design-system" />

      <Link href="/design-system/storybook" className="pt-tile mt-8 flex-col gap-4 p-6 hover:border-border-brand sm:flex-row sm:items-center">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-large bg-surface-brand text-icon-brand">
          <Icon name="auto_stories" size={24} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-title-m">Pantheon storybook</span>
          <span className="max-w-[640px] text-body-m text-text-secondary">
            Every colour token, text style and component, with live previews, controls for each variant, the HTML to copy, specs and do and don&apos;t.
          </span>
        </span>
        <span className="pt-btn pt-btn-primary shrink-0">
          Open storybook
          <Icon name="arrow_forward" size={20} />
        </span>
      </Link>

      {pantheon.length > 0 && (
        <>
          <SectionTitle title="Pantheon" first />
          <CardGrid>
            {pantheon.map((e) => (
              <EntryCard key={e.id} e={e} />
            ))}
          </CardGrid>
        </>
      )}

      {assetEntries.map((e, i) => {
        const files = e.hubPath ? assets.filter((a) => a.path.startsWith(e.hubPath.replace(/\/?$/, "/"))) : [];
        const where = whereText(e);
        return (
          <section key={e.id} id={e.id} className="scroll-mt-4">
            <SectionTitle title={e.title} first={i === 0 && pantheon.length === 0} />
            <p className="-mt-2 mb-2 max-w-[720px] text-body-m text-text-secondary">{e.summary}</p>
            {e.useWhen && <p className="mb-2 max-w-[720px] text-body-m">Use it for: {e.useWhen}</p>}
            {where && (
              <p className="mb-4 flex items-start gap-1 text-body-s text-text-secondary">
                <Icon name="location_on" size={16} className="mt-0.5" />
                {where}
              </p>
            )}
            {files.length > 0 && (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {files.map((f) => (
                  <figure key={f.path} className="pt-tile flex-col overflow-hidden">
                    <div className="flex h-40 items-center justify-center border-b border-border-primary bg-[var(--paper)] p-4">
                      <Preview file={f} fontFamily={f.kind === "font" ? fontFamily(f) : undefined} />
                    </div>
                    <figcaption className="flex items-center justify-between gap-2 p-2 pl-4">
                      <span className="min-w-0 break-all text-label-m">{f.name}</span>
                      <a href={f.url} download className="pt-btn pt-btn-text pt-btn-xs pt-btn-icon" aria-label={`Download ${f.name}`} title="Download">
                        <Icon name="download" size={16} />
                      </a>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>
        );
      })}

      {guide && (
        <section className="mt-16 border-t border-border-primary pt-8">
          <h2 className="mb-4 text-title-l">Every file, where it came from, and its rules</h2>
          <div className="pt-prose" dangerouslySetInnerHTML={{ __html: guide.html }} />
        </section>
      )}
    </Page>
  );
}
