// The playground's folders: what each one holds and how it shows on the home page.
import type { Paper } from "@/components/FolderIcon";
import type { Crumb } from "@/components/Shell";
import { catalog, docs, entriesForProduct, productName, products, prototypesForProduct, visiblePrototypes } from "./hub";
import type { CatalogEntry, Prototype } from "./types";

export type Folder = { id: string; href: string; name: string; count: string; papers: Paper[] };

const countLabel = (n: number, one: string, many: string) => (n === 0 ? "Empty" : `${n} ${n === 1 ? one : many}`);

/** Design system: Pantheon and the icon set it uses, plus the hub's final assets. */
export const designSystemEntries = () =>
  catalog.filter((e) => e.type === "asset" || ((e.type === "skill" || e.type === "site") && e.tags.includes("pantheon")));

/** References: sites, films and videos, except the ones filed under Design system. */
export function referenceEntries() {
  const inDesignSystem = new Set(designSystemEntries().map((e) => e.id));
  return catalog.filter((e) => ["site", "youtube", "video"].includes(e.type) && !inDesignSystem.has(e.id));
}

/** Documents people read: playbooks, project notes and research (the asset guide lives in Design system). */
export const readingDocs = () => docs.filter((d) => d.section !== "assets");

/** Prototypes that aren't for any one product. */
export const otherPrototypes = () => visiblePrototypes().filter((p) => p.products.length === 0);

/** Each original followed by its variants, so versions sit side by side. */
export function withVariantsAfter(list: Prototype[]) {
  const originals = list.filter((p) => !p.variantOf || !list.some((o) => o.slug === p.variantOf));
  return originals.flatMap((o) => [o, ...list.filter((v) => v.variantOf === o.slug)]);
}

/** What a product's folder holds: its own folders, the prototypes outside them, and the hub's entries. */
export function productContents(id: string) {
  const all = withVariantsAfter(prototypesForProduct(id));
  const names = new Map(all.filter((p) => p.folder).map((p) => [p.folderSlug, p.folder]));
  const folders = [...names].map(([slug, name]): Folder => {
    const inside = all.filter((p) => p.folderSlug === slug);
    return { id: slug, href: `/products/${id}/${slug}`, name, count: countLabel(inside.length, "item", "items"), papers: papersFor(inside, []) };
  });
  return { all, folders: folders.sort((a, b) => a.name.localeCompare(b.name)), prototypes: all.filter((p) => !p.folder), entries: entriesForProduct(id) };
}

/** What a folder inside a product holds, such as Inventory in Billing. */
export const productFolderContents = (id: string, slug: string) => withVariantsAfter(prototypesForProduct(id).filter((p) => p.folderSlug === slug));

/** The folders a prototype sits in, outermost first: its first product, then the folder inside it. */
export function trailOf(p: Prototype): Crumb[] {
  const id = p.products[0];
  if (!id) return [{ href: "/prototypes", label: "Other prototypes" }];
  const product = { href: `/products/${id}`, label: productName(id) };
  return p.folder ? [product, { href: `/products/${id}/${p.folderSlug}`, label: p.folder }] : [product];
}

const papersFor = (protos: Prototype[], entries: CatalogEntry[]): Paper[] =>
  [...protos.map((p): Paper => ({ kind: "ui", src: p.cover || undefined })), ...entries.map((): Paper => ({ kind: "doc" }))].slice(0, 3);

export function homeFolders(): Folder[] {
  const reading = readingDocs();
  const design = designSystemEntries();
  const refs = referenceEntries();
  const other = otherPrototypes();
  return [
    { id: "docs", href: "/docs", name: "Docs", count: countLabel(reading.length, "doc", "docs"), papers: reading.slice(0, 3).map((): Paper => ({ kind: "doc" })) },
    {
      id: "design-system",
      href: "/design-system",
      name: "Design system",
      count: countLabel(design.length, "item", "items"),
      papers: design.slice(0, 3).map((e): Paper => ({ kind: e.type === "asset" ? "ui" : "doc" })),
    },
    ...products.map((p) => {
      const { all, entries } = productContents(p.id);
      return { id: p.id, href: `/products/${p.id}`, name: p.name, count: countLabel(all.length + entries.length, "item", "items"), papers: papersFor(all, entries) };
    }),
    ...(other.length ? [{ id: "prototypes", href: "/prototypes", name: "Other prototypes", count: countLabel(other.length, "item", "items"), papers: papersFor(other, []) }] : []),
    { id: "references", href: "/references", name: "References", count: countLabel(refs.length, "item", "items"), papers: refs.slice(0, 3).map((): Paper => ({ kind: "doc" })) },
  ];
}
