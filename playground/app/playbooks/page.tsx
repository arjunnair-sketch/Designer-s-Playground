import type { Metadata } from "next";
import { CardGrid, EntryCard } from "@/components/Cards";
import { PageHeader, SectionTitle, Shell } from "@/components/Shell";
import { entriesOfType } from "@/lib/hub";

export const metadata: Metadata = { title: "Playbooks" };

export default function PlaybooksPage() {
  const skills = entriesOfType("skill");
  const inHub = skills.filter((e) => e.route);
  const elsewhere = skills.filter((e) => !e.route);
  return (
    <Shell>
      <PageHeader
        title="Playbooks"
        description="How the team works with Claude. The hub's own playbooks load by themselves when a task matches; the rest are plugins and skills we use alongside them."
      />
      <section className="mb-12">
        <SectionTitle title="In the hub" />
        <CardGrid>
          {inHub.map((e) => (
            <EntryCard key={e.id} e={e} />
          ))}
        </CardGrid>
      </section>
      {elsewhere.length > 0 && (
        <section>
          <SectionTitle title="Plugins and skills we use" />
          <CardGrid>
            {elsewhere.map((e) => (
              <EntryCard key={e.id} e={e} />
            ))}
          </CardGrid>
        </section>
      )}
    </Shell>
  );
}
