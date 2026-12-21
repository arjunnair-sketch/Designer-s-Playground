// Builds the playground's data from the hub: products, catalog, playbooks,
// project notes, research docs, assets, the Pantheon storybook and prototypes.
//
// It runs before `next dev` and `next build` (npm "predev" and "prebuild"),
// writes everything into generated/ and public/ (both ignored by git), and
// stops with a clear message when a prototype's meta.json is wrong.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, posix, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";

const PG = join(dirname(fileURLToPath(import.meta.url)), "..");
const HUB = join(PG, "..");
const GEN = join(PG, "generated");
const PUB = join(PG, "public");
const site = JSON.parse(readFileSync(join(PG, "site.config.json"), "utf8"));

const problems = [];
const problem = (where, message) => problems.push(`${where}: ${message}`);
const readJSON = (p) => JSON.parse(readFileSync(p, "utf8"));
const toPosix = (p) => p.split("\\").join("/");
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const slugify = (s) => s.toLowerCase().replace(/\.md$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const repoUrl = (hubPath) => `${site.repo}/blob/${site.branch}/${hubPath}`;

function walk(dir, base = dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    if (name === ".DS_Store") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p, base));
    else out.push(toPosix(relative(base, p)));
  }
  return out;
}

function frontmatter(md) {
  if (!md.startsWith("---\n")) return { body: md, fields: {} };
  const end = md.indexOf("\n---", 4);
  if (end === -1) return { body: md, fields: {} };
  const fields = {};
  for (const line of md.slice(4, end).split("\n")) {
    const m = line.match(/^([A-Za-z-]+):\s*(.*)$/);
    if (m) fields[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return { body: md.slice(end + 4).replace(/^\n+/, ""), fields };
}

function plainText(md) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#+\s*/gm, "")
    .replace(/[*_>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function firstParagraph(md) {
  for (const block of md.split(/\n\s*\n/)) {
    const b = block.trim();
    if (!b || /^(#|\||```|-|\d+\.|>|<)/.test(b)) continue;
    const text = plainText(b);
    return text.length > 220 ? `${text.slice(0, 217).trimEnd()}…` : text;
  }
  return "";
}

// ---------- Hub data ----------

const products = readJSON(join(HUB, "products.json"));
const productIds = new Set(products.map((p) => p.id));

// Markdown files the playground shows, and the route each one gets.
const docSources = []; // { hubPath, route, section, group, isMain }
const routeByHubPath = new Map();
const addDoc = (hubPath, route, section, group, isMain = false) => {
  docSources.push({ hubPath, route, section, group, isMain });
  routeByHubPath.set(hubPath, route);
};

const playbooks = [];
for (const name of readdirSync(join(HUB, "skills")).sort()) {
  const dir = join(HUB, "skills", name);
  if (!statSync(dir).isDirectory()) continue;
  const route = `/playbooks/${name}`;
  routeByHubPath.set(`skills/${name}`, route);
  const files = walk(dir);
  const docRoutes = [];
  const others = [];
  for (const f of files) {
    const hubPath = `skills/${name}/${f}`;
    if (f === "SKILL.md") addDoc(hubPath, route, "playbooks", name, true);
    else if (f.endsWith(".md")) {
      const r = `${route}/${slugify(f.replace(/\//g, "-"))}`;
      addDoc(hubPath, r, "playbooks", name);
      docRoutes.push(r);
    } else others.push({ name: f, url: repoUrl(hubPath) });
  }
  playbooks.push({ name, route, docs: docRoutes, files: others });
}

const projects = [];
for (const slug of existsSync(join(HUB, "projects")) ? readdirSync(join(HUB, "projects")).sort() : []) {
  const dir = join(HUB, "projects", slug);
  if (!statSync(dir).isDirectory() || !existsSync(join(dir, "README.md"))) continue;
  const route = `/projects/${slug}`;
  routeByHubPath.set(`projects/${slug}`, route);
  addDoc(`projects/${slug}/README.md`, route, "projects", slug, true);
  const docRoutes = [];
  for (const f of walk(dir)) {
    if (f === "README.md" || !f.endsWith(".md")) continue;
    const r = `${route}/${slugify(basename(f))}`;
    addDoc(`projects/${slug}/${f}`, r, "projects", slug);
    docRoutes.push(r);
  }
  projects.push({ slug, route, docs: docRoutes });
}

const research = [];
routeByHubPath.set("skills", "/docs");
routeByHubPath.set("projects", "/docs");
routeByHubPath.set("research", "/docs");
for (const f of walk(join(HUB, "research"))) {
  if (!f.endsWith(".md") || f === "README.md" || f.includes("/")) continue;
  const slug = slugify(f);
  addDoc(`research/${f}`, `/research/${slug}`, "research", slug, true);
  research.push({ slug, route: `/research/${slug}` });
}

routeByHubPath.set("assets", "/design-system");
routeByHubPath.set("storybook", "/design-system/storybook");
if (existsSync(join(HUB, "assets", "README.md"))) addDoc("assets/README.md", "/design-system", "assets", "assets", true);

// ---------- Markdown ----------

const escapeAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const md = new Marked({ gfm: true });
md.use({
  renderer: {
    link(token) {
      const text = this.parser.parseInline(token.tokens);
      const external = /^https?:\/\//.test(token.href);
      const title = token.title ? ` title="${escapeAttr(token.title)}"` : "";
      const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${escapeAttr(token.href)}"${title}${target}>${text}</a>`;
    },
  },
});

function resolveHref(href, fromHubPath, kind) {
  if (!href || href.startsWith("#") || href.startsWith("/") || /^[a-z][a-z0-9+.-]*:/i.test(href)) return href;
  const [pathPart, hash] = href.split("#");
  let decoded = pathPart;
  try { decoded = decodeURI(pathPart); } catch { /* keep it as written */ }
  const target = posix.normalize(posix.join(posix.dirname(fromHubPath), decoded));
  if (target.startsWith("..")) return "#";
  const clean = target.replace(/\/+$/, "");
  const route = routeByHubPath.get(clean);
  if (route) return route + (hash ? `#${hash}` : "");
  if (kind === "image" && clean.startsWith("assets/") && existsSync(join(HUB, clean))) return `/hub/${clean}`;
  return repoUrl(clean) + (hash ? `#${hash}` : "");
}

const docs = [];
const docText = new Map();
for (const src of docSources) {
  const raw = readFileSync(join(HUB, src.hubPath), "utf8");
  const { body, fields } = frontmatter(raw);
  const heading = body.match(/^#\s+(.+)$/m);
  const title = heading ? heading[1].trim() : fields.name || basename(src.hubPath, ".md");
  const summary = fields.description ? (fields.description.length > 220 ? `${fields.description.slice(0, 217).trimEnd()}…` : fields.description) : firstParagraph(body.replace(/^#\s+.+$/m, ""));
  // The page shows the title itself, so the document's first heading is dropped.
  const tokens = md.lexer(heading ? body.replace(/^#\s+.+$/m, "") : body);
  md.walkTokens(tokens, (t) => {
    if (t.type === "link" || t.type === "image") t.href = resolveHref(t.href, src.hubPath, t.type);
  });
  // fromBody: the summary is the document's own first paragraph, so a page shouldn't repeat it above the text.
  docs.push({ route: src.route, hubPath: src.hubPath, section: src.section, group: src.group, title, summary, fromBody: !fields.description, html: md.parser(tokens) });
  docText.set(src.route, plainText(body).slice(0, 20000));
}
const docByRoute = new Map(docs.map((d) => [d.route, d]));
for (const p of playbooks) Object.assign(p, { title: docByRoute.get(p.route)?.title ?? p.name, summary: docByRoute.get(p.route)?.summary ?? "" });
for (const p of projects) Object.assign(p, { title: docByRoute.get(p.route)?.title ?? p.slug, summary: docByRoute.get(p.route)?.summary ?? "" });
for (const r of research) Object.assign(r, { title: docByRoute.get(r.route)?.title ?? r.slug, summary: docByRoute.get(r.route)?.summary ?? "" });

// ---------- Catalog ----------

const catalog = readJSON(join(HUB, "catalog.json")).map(({ id, data }) => {
  const hubPath = data.hubPath || "";
  let route = "";
  if (hubPath) route = data.type === "asset" ? `/design-system#${id}` : routeByHubPath.get(hubPath.replace(/\/+$/, "")) || "";
  return {
    id,
    type: data.type,
    title: data.title,
    summary: data.summary || "",
    useWhen: data.useWhen || "",
    url: data.url || "",
    location: data.location || "",
    tags: data.tags || [],
    status: data.status || "",
    products: (data.products || []).filter((p) => productIds.has(p)),
    hubPath,
    availability: data.availability || "",
    route,
  };
});

// ---------- Assets (copied so the playground can show them) ----------

const KIND = { svg: "image", png: "image", jpg: "image", jpeg: "image", webp: "image", gif: "image", mp4: "video", webm: "video", mov: "video", mp3: "audio", wav: "audio", m4a: "audio", ogg: "audio", woff2: "font", woff: "font", ttf: "font", otf: "font" };
rmSync(join(PUB, "hub"), { recursive: true, force: true });
const assets = [];
for (const f of walk(join(HUB, "assets"))) {
  if (basename(f) === "README.md") continue;
  const to = join(PUB, "hub", "assets", f);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(join(HUB, "assets", f), to);
  assets.push({ path: `assets/${f}`, url: `/hub/assets/${f}`, name: basename(f), group: posix.dirname(`assets/${f}`), kind: KIND[extname(f).slice(1).toLowerCase()] || "file" });
}

// ---------- Pantheon storybook (a static page; the hub's storybook/ folder is its source) ----------

rmSync(join(PUB, "storybook"), { recursive: true, force: true });
for (const f of walk(join(HUB, "storybook"))) {
  if (!/^(index\.html|fonts\/[^/]+\.woff2)$/.test(f)) continue; // the page and its fonts, not the tools beside them
  const to = join(PUB, "storybook", f);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(join(HUB, "storybook", f), to);
}

// ---------- Prototypes ----------

const FRAMES = ["phone", "tablet", "desktop", "full"];
const KINDS = ["code", "embed", "link"];
const str = (v) => (typeof v === "string" ? v.trim() : "");
rmSync(join(PUB, "covers"), { recursive: true, force: true });
const prototypes = [];
for (const slug of existsSync(join(PG, "prototypes")) ? readdirSync(join(PG, "prototypes")).sort() : []) {
  const dir = join(PG, "prototypes", slug);
  if (!statSync(dir).isDirectory()) continue;
  const where = `prototypes/${slug}`;
  if (!SLUG.test(slug)) { problem(where, "folder names are lower-case words joined by hyphens"); continue; }
  if (!existsSync(join(dir, "meta.json"))) { problem(where, "meta.json is missing"); continue; }
  let m;
  try { m = readJSON(join(dir, "meta.json")); } catch (e) { problem(where, `meta.json is not valid JSON (${e.message})`); continue; }
  const p = {
    slug,
    title: str(m.title),
    summary: str(m.summary),
    owner: str(m.owner),
    created: str(m.created),
    products: Array.isArray(m.products) ? m.products : [],
    folder: str(m.folder),
    folderSlug: slugify(str(m.folder)),
    kind: m.kind ?? "code",
    frame: m.frame ?? "phone",
    status: m.status ?? "active",
    public: m.public === true,
    variantOf: str(m.variantOf),
    variantNote: str(m.variantNote),
    url: str(m.url),
    cover: "",
  };
  if (!p.title) problem(where, "meta.json needs a title");
  if (!p.summary) problem(where, "meta.json needs a one-line summary");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.created)) problem(where, "created must be a date like 2026-12-15");
  if (!Array.isArray(m.products)) problem(where, "products must be a list of product ids from products.json (it can be empty)");
  for (const id of p.products) if (!productIds.has(id)) problem(where, `unknown product "${id}" (see products.json)`);
  if (p.folder && !p.folderSlug) problem(where, "folder needs a name with letters or numbers, like Inventory");
  if (p.folder && !p.products.length) problem(where, "a folder sits inside a product, so products can't be empty");
  if (!KINDS.includes(p.kind)) problem(where, `kind must be one of: ${KINDS.join(", ")}`);
  if (!FRAMES.includes(p.frame)) problem(where, `frame must be one of: ${FRAMES.join(", ")}`);
  if (!["active", "hidden"].includes(p.status)) problem(where, 'status must be "active" or "hidden"');
  if (p.kind === "code" && !existsSync(join(dir, "Prototype.tsx"))) problem(where, "a code prototype needs a Prototype.tsx");
  if (p.kind !== "code" && !/^(https:\/\/|\/static\/)/.test(p.url)) problem(where, `an ${p.kind} prototype needs a url (https://… or /static/…)`);
  if (p.public && p.kind !== "code") problem(where, "only code prototypes can be public");
  const cover = ["png", "jpg", "jpeg", "webp"].map((e) => `cover.${e}`).find((f) => existsSync(join(dir, f)));
  if (cover) {
    mkdirSync(join(PUB, "covers"), { recursive: true });
    copyFileSync(join(dir, cover), join(PUB, "covers", `${slug}${extname(cover)}`));
    p.cover = `/covers/${slug}${extname(cover)}`;
  }
  prototypes.push(p);
}
const bySlug = new Map(prototypes.map((p) => [p.slug, p]));
for (const p of prototypes) {
  if (!p.variantOf) continue;
  const original = bySlug.get(p.variantOf);
  if (!original) problem(`prototypes/${p.slug}`, `variantOf "${p.variantOf}" is not a prototype`);
  else if (original.variantOf) problem(`prototypes/${p.slug}`, `variantOf must name the original ("${original.slug}" is itself a variant of "${original.variantOf}")`);
  if (!p.variantNote) problem(`prototypes/${p.slug}`, "a variant needs a variantNote saying what it tests");
}
prototypes.sort((a, b) => b.created.localeCompare(a.created) || a.title.localeCompare(b.title));

// ---------- Stop on problems, or write everything ----------

if (problems.length) {
  console.error("\nThe playground can't build until these are fixed:\n");
  for (const p of problems) console.error(`  - ${p}`);
  console.error("");
  process.exit(1);
}

rmSync(GEN, { recursive: true, force: true });
mkdirSync(join(GEN, "fonts"), { recursive: true });
const inter = join(HUB, "assets", "fonts", "inter-var-latin.woff2");
if (!existsSync(inter)) { console.error("assets/fonts/inter-var-latin.woff2 is missing: the playground's type is Inter"); process.exit(1); }
copyFileSync(inter, join(GEN, "fonts", "inter-var-latin.woff2"));

writeFileSync(join(GEN, "hub.json"), JSON.stringify({ products, catalog, docs, playbooks, projects, research, prototypes, assets }));
writeFileSync(join(GEN, "public-prototypes.json"), JSON.stringify(prototypes.filter((p) => p.public && p.status !== "hidden").map((p) => p.slug)));

const loaders = prototypes
  .filter((p) => p.kind === "code")
  .map((p) => `  ${JSON.stringify(p.slug)}: () => import(${JSON.stringify(`../prototypes/${p.slug}/Prototype`)}),`)
  .join("\n");
writeFileSync(
  join(GEN, "prototype-loaders.ts"),
  `// Written by scripts/sync-hub.mjs. Don't edit: add a folder under prototypes/ instead.\nimport type { ComponentType } from "react";\n\nexport const loaders: Record<string, () => Promise<{ default: ComponentType }>> = {\n${loaders}\n};\n`,
);

const TYPE_LABEL = { skill: "Playbook", project: "Project", video: "Video", asset: "Asset", site: "Site", youtube: "YouTube" };
const SECTION_LABEL = { playbooks: "Playbook", projects: "Project notes", research: "Research", assets: "Assets guide" };
const productName = (id) => products.find((p) => p.id === id)?.name ?? id;
const index = [
  ...products.map((p) => ({ kind: "Product", title: p.name, text: "", href: `/products/${p.id}` })),
  ...prototypes.filter((p) => p.status !== "hidden").map((p) => ({ kind: p.variantOf ? "Variant" : "Prototype", title: p.title, text: [p.summary, p.variantNote, p.products.map(productName).join(" "), p.folder, p.owner].join(" "), href: `/prototypes/${p.slug}` })),
  ...catalog.map((e) => ({ kind: TYPE_LABEL[e.type] ?? e.type, title: e.title, text: [e.summary, e.useWhen, e.products.map(productName).join(", "), e.tags.join(", ")].filter(Boolean).join(" · "), href: e.route || e.url, external: !e.route && Boolean(e.url) })),
  ...docs.map((d) => ({ kind: SECTION_LABEL[d.section], title: d.title, text: docText.get(d.route) ?? "", href: d.route })),
].filter((i) => i.href);
writeFileSync(join(PUB, "search-index.json"), JSON.stringify(index));

console.log(`Playground data: ${products.length} products, ${catalog.length} catalog entries, ${docs.length} documents, ${assets.length} asset files, ${prototypes.length} prototypes.`);
