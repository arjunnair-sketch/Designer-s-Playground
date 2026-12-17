import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocLayout } from "@/components/DocLayout";
import { Page, PageTitle } from "@/components/Shell";
import { docByRoute, playbooks } from "@/lib/hub";
import { playbookSide } from "../side";

export const dynamicParams = false;

export function generateStaticParams() {
  return playbooks.flatMap((p) => p.docs.map((route) => ({ skill: p.name, file: route.split("/").pop() as string })));
}

export async function generateMetadata({ params }: { params: Promise<{ skill: string; file: string }> }): Promise<Metadata> {
  const { skill, file } = await params;
  return { title: docByRoute(`/playbooks/${skill}/${file}`)?.title ?? "Playbook" };
}

export default async function PlaybookFilePage({ params }: { params: Promise<{ skill: string; file: string }> }) {
  const { skill, file } = await params;
  const playbook = playbooks.find((p) => p.name === skill);
  const doc = docByRoute(`/playbooks/${skill}/${file}`);
  if (!playbook || !doc) notFound();
  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { href: "/docs", label: "Docs" }, { href: playbook.route, label: playbook.title }, { label: doc.title }]}>
      <PageTitle title={doc.title} description={doc.fromBody ? undefined : doc.summary} />
      <DocLayout doc={doc} side={playbookSide(playbook, doc.route)} sideTitle="In this playbook" />
    </Page>
  );
}
