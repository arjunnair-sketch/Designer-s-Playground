import { CardGrid, FolderCard, PrototypeCard } from "@/components/Cards";
import { Icon } from "@/components/Icon";
import { EmptyState, SectionTitle, Shell } from "@/components/Shell";
import { TextField } from "@/components/TextField";
import { assets, catalog, galleryCards, playbooks, products, research, variantsOf, visiblePrototypes } from "@/lib/hub";
import { SITE } from "@/lib/site";

export default function Home() {
  const cards = galleryCards(visiblePrototypes());
  const count = (...types: string[]) => catalog.filter((e) => types.includes(e.type)).length;
  const folders = [
    { href: "/products", icon: "category", title: "Products", text: "Petpooja's products, each with its prototypes, projects and files.", count: products.length },
    { href: "/prototypes", icon: "devices", title: "Prototypes", text: "Everything built here, each with its variants side by side.", count: cards.length },
    { href: "/playbooks", icon: "menu_book", title: "Playbooks", text: "How the team works with Claude: our skills and the plugins we use.", count: count("skill") },
    { href: "/projects", icon: "folder_open", title: "Projects", text: "Finished work: what it was, what to reuse, where the files are.", count: count("project") },
    { href: "/assets", icon: "photo_library", title: "Assets", text: "Logos, the POSS outro, film fonts: final files to use as they are.", count: assets.length },
    { href: "/references", icon: "bookmarks", title: "References", text: "Sites and films the team learns from.", count: count("site", "youtube", "video") },
    { href: "/research", icon: "science", title: "Research", text: "Merchant research and user journeys, one document each.", count: research.length },
  ];
  const exampleProduct = products.find((p) => p.id === "captain-app")?.name ?? products[0]?.name ?? "a product";

  return (
    <Shell>
      <section className="mb-12 flex flex-col gap-4">
        <h1 className="max-w-[760px] text-display-l text-balance">Prototypes and know-how for every Petpooja product</h1>
        <p className="max-w-[640px] text-body-l text-text-secondary">
          Try what the team is building, compare its versions, and find the playbooks, files and references behind it. Ask Claude for a prototype and it
          appears here. {playbooks.length > 0 && `The hub's ${playbooks.length} playbooks travel with it.`}
        </p>
        <form action="/search" className="w-full max-w-[560px] pt-2" role="search">
          <TextField name="q" type="search" label="Search prototypes, playbooks, projects and docs" icon="search" large />
        </form>
      </section>

      <section className="mb-12">
        <SectionTitle title="Folders" />
        <CardGrid>
          {folders.map((f) => (
            <FolderCard key={f.href} {...f} />
          ))}
        </CardGrid>
      </section>

      <section className="mb-12">
        <SectionTitle title="Latest prototypes" action={cards.length > 6 ? { href: "/prototypes", label: "All prototypes" } : undefined} />
        {cards.length ? (
          <CardGrid>
            {cards.slice(0, 6).map((p) => (
              <PrototypeCard key={p.slug} p={p} variants={variantsOf(p.slug).length} />
            ))}
          </CardGrid>
        ) : (
          <EmptyState title="No prototypes yet" text="Ask Claude for the first one, as below." />
        )}
      </section>

      <section className="pt-card flex flex-col gap-4 p-6">
        <div className="flex items-center gap-2">
          <Icon name="add_circle" size={24} className="text-icon-brand" />
          <h2 className="text-title-l">Add a prototype</h2>
        </div>
        <p className="max-w-[720px] text-body-m text-text-secondary">
          Open Claude Code in the playground&apos;s repository, on your laptop or at claude.ai/code, and say what you want in a sentence or two. Claude builds it
          here in Pantheon, checks it on a phone and a desktop screen, and opens a pull request. When the pull request is merged, it shows up in this gallery.
        </p>
        <div className="max-w-[720px] rounded-medium border border-border-primary bg-surface-secondary p-4 text-body-m">
          Create a prototype called &quot;Split the bill&quot; for {exampleProduct}: the captain splits a table&apos;s bill by guest or by item. Open a pull request
          when it&apos;s done.
        </div>
        <ul className="grid max-w-[720px] gap-2 text-body-m sm:grid-cols-2">
          <li className="flex gap-2">
            <Icon name="call_split" size={20} className="text-icon-brand" />
            <span>
              <strong className="font-semibold">Try an idea:</strong> &quot;Make a variant of Split the bill where…&quot; The original stays as it is.
            </span>
          </li>
          <li className="flex gap-2">
            <Icon name="input" size={20} className="text-icon-brand" />
            <span>
              <strong className="font-semibold">Bring one in:</strong> &quot;Add my prototype at https://… to the playground.&quot;
            </span>
          </li>
          <li className="flex gap-2">
            <Icon name="tune" size={20} className="text-icon-brand" />
            <span>
              <strong className="font-semibold">Tune it live:</strong> mention what should be adjustable and you get a control panel.
            </span>
          </li>
          <li className="flex gap-2">
            <Icon name="public" size={20} className="text-icon-brand" />
            <span>
              <strong className="font-semibold">Share it:</strong> &quot;Make Split the bill public&quot; gives a link that needs no password.
            </span>
          </li>
        </ul>
        <a
          href={`${SITE.repo}/blob/${SITE.branch}/playground/README.md`}
          target="_blank"
          rel="noopener noreferrer"
          className="pt-btn pt-btn-tonal pt-btn-sm self-start"
        >
          How the playground works
          <Icon name="open_in_new" size={18} />
        </a>
      </section>
    </Shell>
  );
}
