import type { Metadata } from "next";
import { CardGrid, FolderCard } from "@/components/Cards";
import { PageHeader, Shell } from "@/components/Shell";
import { entriesForProduct, products, prototypesForProduct } from "@/lib/hub";
import { productIcon } from "@/lib/products";

export const metadata: Metadata = { title: "Products" };

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default function ProductsPage() {
  return (
    <Shell>
      <PageHeader
        title="Products"
        description={`Petpooja's ${products.length} products. Each folder holds the prototypes built for it and the projects, films, files and references the team keeps for it.`}
      />
      <CardGrid>
        {products.map((p) => {
          const protos = prototypesForProduct(p.id).filter((x) => !x.variantOf).length;
          const entries = entriesForProduct(p.id).length;
          const text = protos || entries ? `${plural(protos, "prototype", "prototypes")} · ${plural(entries, "hub entry", "hub entries")}` : "Nothing here yet";
          return <FolderCard key={p.id} href={`/products/${p.id}`} icon={productIcon(p.id)} title={p.name} text={text} />;
        })}
      </CardGrid>
    </Shell>
  );
}
