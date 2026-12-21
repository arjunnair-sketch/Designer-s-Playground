import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Banner } from "@/components/Banner";
import { CardGrid, EntryCard, FolderTile, PrototypeCard } from "@/components/Cards";
import { EmptyState, Page, SectionTitle } from "@/components/Shell";
import { productContents } from "@/lib/folders";
import { productById, products, prototypeBySlug } from "@/lib/hub";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: productById(id)?.name ?? "Product" };
}

export default async function ProductFolder({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = productById(id);
  if (!product) notFound();
  const { all, folders, prototypes, entries } = productContents(id);

  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { label: product.name }]}>
      <Banner title={product.name} name={id} />
      {folders.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {folders.map((f) => (
            <FolderTile key={f.id} folder={f} />
          ))}
        </div>
      )}
      {prototypes.length > 0 && (
        <div className="mt-6">
          <CardGrid>
            {prototypes.map((p) => (
              <PrototypeCard key={p.slug} p={p} originalTitle={p.variantOf ? prototypeBySlug(p.variantOf)?.title : undefined} />
            ))}
          </CardGrid>
        </div>
      )}
      {entries.length > 0 && (
        <>
          <SectionTitle title="From the hub" first={all.length === 0} />
          <CardGrid>
            {entries.map((e) => (
              <EntryCard key={e.id} e={e} />
            ))}
          </CardGrid>
        </>
      )}
      {all.length === 0 && entries.length === 0 && (
        <div className="mt-6">
          <EmptyState
            title={`Nothing for ${product.name} yet`}
            text={`Ask Claude in the playground's repository: "Create a prototype for ${product.name} that …". It appears here once its pull request is merged. Projects, films and files harvested into the hub for ${product.name} show up here too.`}
          />
        </div>
      )}
    </Page>
  );
}
