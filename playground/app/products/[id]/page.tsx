import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardGrid, EntryCard, PrototypeCard } from "@/components/Cards";
import { EmptyState, PageHeader, SectionTitle, Shell } from "@/components/Shell";
import { entriesForProduct, galleryCards, productById, products, prototypesForProduct, variantsOf } from "@/lib/hub";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: productById(id)?.name ?? "Product" };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = productById(id);
  if (!product) notFound();
  const cards = galleryCards(prototypesForProduct(id));
  const entries = entriesForProduct(id);

  return (
    <Shell>
      <PageHeader
        back={{ href: "/products", label: "All products" }}
        title={product.name}
        description={`Everything the team keeps for ${product.name}: prototypes, projects, films, files and references.`}
      />
      <section className="mb-12">
        <SectionTitle title="Prototypes" />
        {cards.length ? (
          <CardGrid>
            {cards.map((p) => (
              <PrototypeCard key={p.slug} p={p} variants={variantsOf(p.slug).length} />
            ))}
          </CardGrid>
        ) : (
          <EmptyState
            title={`No prototypes for ${product.name} yet`}
            text={`Ask Claude in the playground's repository: "Create a prototype for ${product.name} that …". It appears here once its pull request is merged.`}
          />
        )}
      </section>
      <section>
        <SectionTitle title="From the hub" />
        {entries.length ? (
          <CardGrid>
            {entries.map((e) => (
              <EntryCard key={e.id} e={e} />
            ))}
          </CardGrid>
        ) : (
          <EmptyState title="Nothing in the hub yet" text={`When a project, film or file is harvested into the hub for ${product.name}, it shows up here.`} />
        )}
      </section>
    </Shell>
  );
}
