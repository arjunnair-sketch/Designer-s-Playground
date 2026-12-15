import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageHeader, Shell } from "@/components/Shell";
import { research } from "@/lib/hub";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  return (
    <Shell>
      <PageHeader
        title="Research"
        description="Merchant research, user journeys and similar documents, one Markdown file each in the hub's research folder. Claude reads them before making design calls."
      />
      {research.length ? (
        <ul className="flex flex-col divide-y divide-border-primary border-y border-border-primary">
          {research.map((r) => (
            <li key={r.slug}>
              <Link href={r.route} className="flex flex-col gap-1 py-4 hover:bg-surface-secondary">
                <span className="text-title-m">{r.title}</span>
                {r.summary && <span className="text-body-s text-text-secondary">{r.summary}</span>}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No research documents yet"
          text={'Give Claude the document (a file or pasted notes) and ask: "Add this to the playground\'s research." It goes into research/ as one Markdown file, with names of merchants, customers and staff taken out.'}
        />
      )}
    </Shell>
  );
}
