import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductChips } from "@/components/Cards";
import { DocLayout } from "@/components/DocLayout";
import { Icon } from "@/components/Icon";
import { Page, PageTitle } from "@/components/Shell";
import { catalog, docByRoute, projects } from "@/lib/hub";
import { projectSide } from "./side";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects.find((p) => p.slug === slug)?.title ?? "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const doc = project && docByRoute(project.route);
  if (!project || !doc) notFound();
  const entry = catalog.find((e) => e.route === project.route);
  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { href: "/docs", label: "Docs" }, { label: doc.title }]}>
      <PageTitle title={doc.title} description={doc.fromBody ? undefined : doc.summary}>
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {entry && <ProductChips ids={entry.products} />}
          {entry?.url && (
            <a href={entry.url} target="_blank" rel="noopener noreferrer" className="pt-btn pt-btn-tonal pt-btn-sm">
              Open the final work
              <Icon name="open_in_new" size={18} />
            </a>
          )}
        </div>
      </PageTitle>
      <DocLayout doc={doc} side={projectSide(project, doc.route)} sideTitle="Project notes" />
    </Page>
  );
}
