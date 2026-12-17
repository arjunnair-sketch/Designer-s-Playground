import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocLayout } from "@/components/DocLayout";
import { Page, PageTitle } from "@/components/Shell";
import { docByRoute, projects } from "@/lib/hub";
import { projectSide } from "../side";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.flatMap((p) => p.docs.map((route) => ({ slug: p.slug, file: route.split("/").pop() as string })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; file: string }> }): Promise<Metadata> {
  const { slug, file } = await params;
  return { title: docByRoute(`/projects/${slug}/${file}`)?.title ?? "Project notes" };
}

export default async function ProjectFilePage({ params }: { params: Promise<{ slug: string; file: string }> }) {
  const { slug, file } = await params;
  const project = projects.find((p) => p.slug === slug);
  const doc = docByRoute(`/projects/${slug}/${file}`);
  if (!project || !doc) notFound();
  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { href: "/docs", label: "Docs" }, { href: project.route, label: project.title }, { label: doc.title }]}>
      <PageTitle title={doc.title} description={doc.fromBody ? undefined : doc.summary} />
      <DocLayout doc={doc} side={projectSide(project, doc.route)} sideTitle="Project notes" />
    </Page>
  );
}
