import type { Metadata } from "next";
import { Banner } from "@/components/Banner";
import { CardGrid, EntryCard } from "@/components/Cards";
import { Page, SectionTitle } from "@/components/Shell";
import { referenceEntries } from "@/lib/folders";

export const metadata: Metadata = { title: "References" };

export default function ReferencesFolder() {
  const refs = referenceEntries();
  const groups = [
    { title: "Films we made", entries: refs.filter((e) => e.type === "video") },
    { title: "Sites", entries: refs.filter((e) => e.type === "site") },
    { title: "YouTube", entries: refs.filter((e) => e.type === "youtube") },
  ].filter((g) => g.entries.length);

  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { label: "References" }]}>
      <Banner title="References" name="references" />
      {groups.map((g, i) => (
        <section key={g.title}>
          <SectionTitle title={g.title} first={i === 0} />
          <CardGrid>
            {g.entries.map((e) => (
              <EntryCard key={e.id} e={e} />
            ))}
          </CardGrid>
        </section>
      ))}
    </Page>
  );
}
