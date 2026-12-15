import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loaders } from "@/generated/prototype-loaders";
import { prototypeBySlug, prototypes } from "@/lib/hub";

// The prototype on its own, with no playground around it. The viewer shows
// this page inside a device frame; "Open alone" opens it in a new tab.
export const dynamicParams = false;

export function generateStaticParams() {
  return prototypes.filter((p) => p.kind === "code").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: prototypeBySlug(slug)?.title ?? "Prototype" };
}

export default async function PrototypeView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const load = loaders[slug];
  if (!load) notFound();
  const { default: Prototype } = await load();
  return <Prototype />;
}
