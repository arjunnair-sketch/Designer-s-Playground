import type { Metadata } from "next";
import { CardGrid, EntryCard } from "@/components/Cards";
import { EmptyState, PageHeader, Shell } from "@/components/Shell";
import { entriesOfType } from "@/lib/hub";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const list = entriesOfType("project");
  return (
    <Shell>
      <PageHeader
        title="Projects"
        description="Finished work the team learns from: what it was, what to reuse, what to avoid, and where its files are. Projects with notes in the hub open here."
      />
      {list.length ? (
        <CardGrid>
          {list.map((e) => (
            <EntryCard key={e.id} e={e} />
          ))}
        </CardGrid>
      ) : (
        <EmptyState title="No projects yet" text="Run /harvest at the end of a project to add its card." />
      )}
    </Shell>
  );
}
