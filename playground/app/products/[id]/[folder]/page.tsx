import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Banner } from "@/components/Banner";
import { CardGrid, PrototypeCard } from "@/components/Cards";
import { EmptyState, Page } from "@/components/Shell";
import { productFolderContents } from "@/lib/folders";
import { productById, prototypeBySlug, prototypes } from "@/lib/hub";

type Params = Promise<{ id: string; folder: string }>;

export const dynamicParams = false;

// Hidden prototypes count too: their pages stay reachable, so the folder they lead back to must exist.
export function generateStaticParams() {
  const paths = prototypes.filter((p) => p.folder).flatMap((p) => p.products.map((id) => `${id}/${p.folderSlug}`));
  return [...new Set(paths)].map((path) => {
    const [id, folder] = path.split("/");
    return { id, folder };
  });
}

const folderName = (id: string, slug: string) => prototypes.find((p) => p.products.includes(id) && p.folderSlug === slug)?.folder;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id, folder } = await params;
  return { title: [folderName(id, folder), productById(id)?.name].filter(Boolean).join(" · ") || "Folder" };
}

// A folder inside a product's folder, such as Billing > Inventory. Prototypes join it with "folder" in their meta.json.
export default async function ProductSubfolder({ params }: { params: Params }) {
  const { id, folder } = await params;
  const product = productById(id);
  const name = folderName(id, folder);
  if (!product || !name) notFound();
  const list = productFolderContents(id, folder);

  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { href: `/products/${id}`, label: product.name }, { label: name }]}>
      <Banner title={name} name={`${id}-${folder}`} />
      <div className="mt-6">
        {list.length ? (
          <CardGrid>
            {list.map((p) => (
              <PrototypeCard key={p.slug} p={p} originalTitle={p.variantOf ? prototypeBySlug(p.variantOf)?.title : undefined} />
            ))}
          </CardGrid>
        ) : (
          <EmptyState title="Nothing here" text={`Everything in ${name} is hidden for now. Hidden prototypes keep their pages.`} />
        )}
      </div>
    </Page>
  );
}
