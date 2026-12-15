import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loaders } from "@/generated/prototype-loaders";
import { prototypes } from "@/lib/hub";

// A public prototype: anyone with the link can open it, no password needed.
// Only prototypes whose meta.json says "public": true are built here.
const shared = () => prototypes.filter((p) => p.public && p.kind === "code" && p.status !== "hidden");

export const dynamicParams = false;

export function generateStaticParams() {
  // A placeholder keeps the build happy while nothing is public; it 404s.
  const list = shared();
  return list.length ? list.map((p) => ({ slug: p.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = shared().find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: p.cover ? [p.cover] : undefined },
  };
}

export default async function PublicPrototype({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = shared().find((x) => x.slug === slug);
  const load = p && loaders[p.slug];
  if (!load) notFound();
  const { default: Prototype } = await load();
  return <Prototype />;
}
