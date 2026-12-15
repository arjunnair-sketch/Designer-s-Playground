import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocLayout } from "@/components/DocLayout";
import { PageHeader, Shell } from "@/components/Shell";
import { docByRoute, playbooks } from "@/lib/hub";
import { playbookSide } from "./side";

export const dynamicParams = false;

export function generateStaticParams() {
  return playbooks.map((p) => ({ skill: p.name }));
}

export async function generateMetadata({ params }: { params: Promise<{ skill: string }> }): Promise<Metadata> {
  const { skill } = await params;
  return { title: playbooks.find((p) => p.name === skill)?.title ?? "Playbook" };
}

export default async function PlaybookPage({ params }: { params: Promise<{ skill: string }> }) {
  const { skill } = await params;
  const playbook = playbooks.find((p) => p.name === skill);
  const doc = playbook && docByRoute(playbook.route);
  if (!playbook || !doc) notFound();
  return (
    <Shell>
      <PageHeader back={{ href: "/playbooks", label: "All playbooks" }} title={doc.title} description={doc.fromBody ? undefined : doc.summary}>
        <p className="text-body-s text-text-secondary">
          Claude uses it by itself when a task matches. To call it directly, type{" "}
          <code className="rounded-small bg-surface-tertiary px-1 font-mono text-body-s">/petpooja-design-hub:{playbook.name}</code>
        </p>
      </PageHeader>
      <DocLayout doc={doc} side={playbookSide(playbook, doc.route)} sideTitle="In this playbook" />
    </Shell>
  );
}
