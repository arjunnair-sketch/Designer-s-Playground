import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/components/SearchClient";
import { PageHeader, Shell } from "@/components/Shell";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <Shell>
      <PageHeader title="Search" description="Prototypes, products, playbooks, projects, assets, references and the full text of every document." />
      <Suspense fallback={<p className="text-body-m text-text-secondary">Loading…</p>}>
        <SearchClient />
      </Suspense>
    </Shell>
  );
}
