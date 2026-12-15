import type { Metadata } from "next";
import { CardGrid, EntryCard } from "@/components/Cards";
import { PageHeader, SectionTitle, Shell } from "@/components/Shell";
import { entriesOfType } from "@/lib/hub";

export const metadata: Metadata = { title: "References" };

export default function ReferencesPage() {
  const groups = [
    { title: "Films we made", entries: entriesOfType("video") },
    { title: "Sites", entries: entriesOfType("site") },
    { title: "YouTube", entries: entriesOfType("youtube") },
  ].filter((g) => g.entries.length);
  return (
    <Shell>
      <PageHeader title="References" description="Sites and films the team learns from, each with a note on what to take from it." />
      {groups.map((g) => (
        <section key={g.title} className="mb-12">
          <SectionTitle title={g.title} />
          <CardGrid>
            {g.entries.map((e) => (
              <EntryCard key={e.id} e={e} />
            ))}
          </CardGrid>
        </section>
      ))}
    </Shell>
  );
}
