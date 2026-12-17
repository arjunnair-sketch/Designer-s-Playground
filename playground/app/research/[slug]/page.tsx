import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocLayout } from "@/components/DocLayout";
import { Page, PageTitle } from "@/components/Shell";
import { docByRoute, research } from "@/lib/hub";

export const dynamicParams = false;

export function generateStaticParams() {
  // A placeholder keeps the build happy while the folder is empty; it 404s.
  return research.length ? research.map((r) => ({ slug: r.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: research.find((r) => r.slug === slug)?.title ?? "Research" };
}

export default async function ResearchDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = docByRoute(`/research/${slug}`);
  if (!doc) notFound();
  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { href: "/docs", label: "Docs" }, { label: doc.title }]}>
      <PageTitle title={doc.title} description={doc.fromBody ? undefined : doc.summary} />
      <DocLayout doc={doc} />
    </Page>
  );
}
