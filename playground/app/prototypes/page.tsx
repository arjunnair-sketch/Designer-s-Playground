import type { Metadata } from "next";
import Link from "next/link";
import { CardGrid, PrototypeCard } from "@/components/Cards";
import { Icon } from "@/components/Icon";
import { EmptyState, PageHeader, Shell } from "@/components/Shell";
import { galleryCards, products, prototypes, prototypesForProduct, variantsOf, visiblePrototypes } from "@/lib/hub";
import { productIcon } from "@/lib/products";

export const metadata: Metadata = { title: "Prototypes" };

export default function PrototypesPage() {
  const cards = galleryCards(visiblePrototypes());
  const hidden = prototypes.filter((p) => p.status === "hidden").length;
  const withWork = products.filter((p) => prototypesForProduct(p.id).length > 0);

  return (
    <Shell>
      <PageHeader
        title="Prototypes"
        description="Everything built in the playground. A prototype's variants open from its page, side by side with the original."
      >
        {withWork.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {withWork.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`} className="pt-chip">
                <Icon name={productIcon(p.id)} size={16} />
                {p.name}
              </Link>
            ))}
          </div>
        )}
      </PageHeader>
      {cards.length ? (
        <CardGrid>
          {cards.map((p) => (
            <PrototypeCard key={p.slug} p={p} variants={variantsOf(p.slug).length} />
          ))}
        </CardGrid>
      ) : (
        <EmptyState title="No prototypes yet" text='Ask Claude in the playground&apos;s repository: "Create a prototype called … for …". It appears here once its pull request is merged.' />
      )}
      {hidden > 0 && (
        <p className="mt-8 text-body-s text-text-secondary">
          {hidden === 1 ? "1 version is" : `${hidden} versions are`} hidden because another variant won. They still open from their original&apos;s page.
        </p>
      )}
    </Shell>
  );
}
