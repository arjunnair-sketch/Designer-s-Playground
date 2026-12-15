import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { EmptyState, PageHeader, SectionTitle, Shell } from "@/components/Shell";
import { assets, docByRoute, entriesOfType, whereText } from "@/lib/hub";
import type { AssetFile } from "@/lib/types";

export const metadata: Metadata = { title: "Assets" };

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
        <span className="text-display-m" style={{ fontFamily, fontStyle: /italic/i.test(file.name) ? "italic" : "normal" }}>
          Aa Bb 123 ₹
        </span>
      );
    default:
      return <Icon name="draft" size={24} className="text-icon-brand" />;
  }
}

export default function AssetsPage() {
  const entries = entriesOfType("asset");
  const guide = docByRoute("/assets");
  const fonts = assets.filter((a) => a.kind === "font");
  const fontFamily = (a: AssetFile) => `asset-font-${fonts.indexOf(a)}`;

  return (
    <Shell>
      {fonts.length > 0 && (
        <style>{fonts.map((a) => `@font-face{font-family:"${fontFamily(a)}";src:url("${a.url}") format("woff2");font-display:swap}`).join("")}</style>
      )}
      <PageHeader
        title="Assets"
        description="Final, reusable files. Use them as they are instead of drawing your own: every file here was approved in a finished project."
      />
      {entries.length === 0 && <EmptyState title="No assets yet" text="Harvest a finished project to add its final files." />}
      {entries.map((e) => {
        const files = e.hubPath ? assets.filter((a) => a.path.startsWith(e.hubPath.replace(/\/?$/, "/"))) : [];
        const where = whereText(e);
        return (
          <section key={e.id} id={e.id} className="mb-12 scroll-mt-[136px]">
            <SectionTitle title={e.title} />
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
                  <figure key={f.path} className="pt-card flex flex-col overflow-hidden">
                    <div className="flex h-40 items-center justify-center border-b border-border-primary bg-surface-secondary p-4">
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
        <section className="border-t border-border-primary pt-8">
          <SectionTitle title="Every file, where it came from, and its rules" />
          <div className="pt-prose" dangerouslySetInnerHTML={{ __html: guide.html }} />
        </section>
      )}
    </Shell>
  );
}
