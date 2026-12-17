import type { Metadata } from "next";
import { Banner } from "@/components/Banner";
import { CardGrid, DocCard, EntryCard } from "@/components/Cards";
import { EmptyState, Page, SectionTitle } from "@/components/Shell";
import { docByRoute, entriesOfType, playbooks, projects, research } from "@/lib/hub";

export const metadata: Metadata = { title: "Docs" };

const pages = (n: number) => (n === 1 ? "1 page" : `${n} pages`);

export default function DocsFolder() {
  const plugins = entriesOfType("skill").filter((e) => !e.route);
  const projectDocs = projects.flatMap((p) => [p.route, ...p.docs]).map((route) => docByRoute(route)).filter((d) => d !== undefined);

  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { label: "Docs" }]}>
      <Banner title="Docs" name="docs" />

      <SectionTitle title="Playbooks" first />
      <CardGrid>
        {playbooks.map((pb) => (
          <DocCard key={pb.name} href={pb.route} kind="Playbook" title={pb.title} summary={pb.summary} meta={pages(pb.docs.length + 1)} />
        ))}
      </CardGrid>

      {projectDocs.length > 0 && (
        <>
          <SectionTitle title="Project notes" />
          <CardGrid>
            {projectDocs.map((d) => (
              <DocCard key={d.route} href={d.route} kind="Project notes" title={d.title} summary={d.summary} />
            ))}
          </CardGrid>
        </>
      )}

      <SectionTitle title="Research" id="research" />
      {research.length ? (
        <CardGrid>
          {research.map((r) => (
            <DocCard key={r.slug} href={r.route} kind="Research" title={r.title} summary={r.summary} />
          ))}
        </CardGrid>
      ) : (
        <EmptyState
          title="No research yet"
          text={'Give Claude a research document and ask: "Add this to the playground\'s research." It goes into the hub\'s research/ folder as one Markdown file, with the names of merchants, customers and staff taken out.'}
        />
      )}

      {plugins.length > 0 && (
        <>
          <SectionTitle title="Plugins and skills we use" />
          <CardGrid>
            {plugins.map((e) => (
              <EntryCard key={e.id} e={e} />
            ))}
          </CardGrid>
        </>
      )}
    </Page>
  );
}
