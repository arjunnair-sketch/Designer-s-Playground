// Everything the playground shows, read from generated/hub.json (written by
// scripts/sync-hub.mjs from the hub's files). Import this only in server
// components, so the data stays out of the browser bundle.
import data from "@/generated/hub.json";
import type { CatalogEntry, EntryType, Hub, Prototype } from "./types";

export const hub = data as unknown as Hub;
export const { products, catalog, docs, playbooks, projects, research, prototypes, assets } = hub;

export const TYPE_LABEL: Record<EntryType, string> = {
  skill: "Playbook",
  project: "Project",
  video: "Video",
  asset: "Asset",
  site: "Site",
  youtube: "YouTube",
};

/** Where an entry lives, in plain words (catalog `availability`). */
export const WHERE_LABEL: Record<string, string> = {
  hub: "In the hub",
  plugin: "Claude plugin, installed for everyone",
  install: "Install it yourself",
  link: "Online",
  "local-only": "Only on one laptop for now",
};

export const productName = (id: string) => products.find((p) => p.id === id)?.name ?? id;
export const productById = (id: string) => products.find((p) => p.id === id);

export const prototypeBySlug = (slug: string) => prototypes.find((p) => p.slug === slug);

/** Prototypes people can see in the gallery (hidden ones stay reachable by URL). */
export const visiblePrototypes = (list: Prototype[] = prototypes) => list.filter((p) => p.status !== "hidden");

/** The cards to show: originals, plus variants whose original isn't in the list. */
export const galleryCards = (list: Prototype[]) => list.filter((p) => !p.variantOf || !list.some((o) => o.slug === p.variantOf));

export const variantsOf = (slug: string, includeHidden = false) =>
  prototypes.filter((p) => p.variantOf === slug && (includeHidden || p.status !== "hidden"));

/** The original and all its variants, original first. */
export const familyOf = (p: Prototype) => {
  const original = p.variantOf ? prototypeBySlug(p.variantOf) ?? p : p;
  return [original, ...prototypes.filter((v) => v.variantOf === original.slug && (v.status !== "hidden" || v.slug === p.slug))];
};

export const prototypesForProduct = (id: string) => visiblePrototypes().filter((p) => p.products.includes(id));
export const entriesForProduct = (id: string) => catalog.filter((e) => e.products.includes(id));
export const entriesOfType = (...types: EntryType[]) => catalog.filter((e) => types.includes(e.type));

export const docByRoute = (route: string) => docs.find((d) => d.route === route);

/** Where an entry lives, in one line: "In the hub · skills/video-production". */
export function whereText(e: CatalogEntry): string {
  const location = e.availability === "hub" ? e.location.replace(/^Petpooja Design Hub\s*·\s*/, "") : e.location;
  return [WHERE_LABEL[e.availability], location].filter(Boolean).join(" · ");
}

export function entryLink(e: CatalogEntry): { href: string; external: boolean } | null {
  if (e.route) return { href: e.route, external: false };
  if (e.url) return { href: e.url, external: true };
  return null;
}
