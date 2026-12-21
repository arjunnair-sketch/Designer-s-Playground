export type Product = { id: string; name: string };

export type EntryType = "skill" | "project" | "video" | "asset" | "site" | "youtube";

/** One entry from the hub's catalog.json, as the playground shows it. */
export type CatalogEntry = {
  id: string;
  type: EntryType;
  title: string;
  summary: string;
  useWhen: string;
  url: string;
  location: string;
  tags: string[];
  status: string;
  products: string[];
  hubPath: string;
  availability: string;
  /** The playground page for it, when the hub holds it ("" otherwise). */
  route: string;
};

/** A Markdown file from the hub, rendered to HTML by scripts/sync-hub.mjs. */
export type Doc = {
  route: string;
  hubPath: string;
  section: "playbooks" | "projects" | "research" | "assets";
  group: string;
  title: string;
  summary: string;
  /** True when the summary is just the document's first paragraph (so pages don't repeat it). */
  fromBody: boolean;
  html: string;
};

export type FileLink = { name: string; url: string };

export type Playbook = { name: string; title: string; summary: string; route: string; docs: string[]; files: FileLink[] };
export type ProjectNotes = { slug: string; title: string; summary: string; route: string; docs: string[] };
export type ResearchDoc = { slug: string; title: string; summary: string; route: string };

export type Frame = "phone" | "tablet" | "desktop" | "full";

/** A prototype's meta.json, checked and filled in by scripts/sync-hub.mjs. */
export type Prototype = {
  slug: string;
  title: string;
  summary: string;
  owner: string;
  created: string;
  products: string[];
  /** The folder inside each product's folder, such as Inventory in Billing ("" for none). */
  folder: string;
  folderSlug: string;
  kind: "code" | "embed" | "link";
  frame: Frame;
  status: "active" | "hidden";
  public: boolean;
  variantOf: string;
  variantNote: string;
  url: string;
  cover: string;
};

export type AssetFile = { path: string; url: string; name: string; group: string; kind: "image" | "video" | "audio" | "font" | "file" };

export type Hub = {
  products: Product[];
  catalog: CatalogEntry[];
  docs: Doc[];
  playbooks: Playbook[];
  projects: ProjectNotes[];
  research: ResearchDoc[];
  prototypes: Prototype[];
  assets: AssetFile[];
};
