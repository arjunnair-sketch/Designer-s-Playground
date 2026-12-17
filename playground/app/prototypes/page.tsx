import type { Metadata } from "next";
import { Banner } from "@/components/Banner";
import { CardGrid, PrototypeCard } from "@/components/Cards";
import { EmptyState, Page } from "@/components/Shell";
import { otherPrototypes, withVariantsAfter } from "@/lib/folders";
import { prototypeBySlug } from "@/lib/hub";

export const metadata: Metadata = { title: "Other prototypes" };

// Prototypes that aren't for any one product. Everything else lives in its product's folder.
export default function OtherPrototypesFolder() {
  const list = withVariantsAfter(otherPrototypes());
  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { label: "Other prototypes" }]}>
      <Banner title="Other prototypes" name="prototypes" />
      <div className="mt-6">
        {list.length ? (
          <CardGrid>
            {list.map((p) => (
              <PrototypeCard key={p.slug} p={p} originalTitle={p.variantOf ? prototypeBySlug(p.variantOf)?.title : undefined} />
            ))}
          </CardGrid>
        ) : (
          <EmptyState title="Nothing here" text="Prototypes that aren't for one product show up here. Everything else is in its product's folder on the home page." />
        )}
      </div>
    </Page>
  );
}
