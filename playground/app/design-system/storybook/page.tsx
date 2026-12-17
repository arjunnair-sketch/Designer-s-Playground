import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { TopBar } from "@/components/Shell";
import { STORYBOOK_SRC, StorybookFrame } from "@/components/StorybookFrame";

export const metadata: Metadata = { title: "Pantheon storybook" };

// The storybook has its own sidebar, so it gets the full width and height below the top bar.
export default function StorybookPage() {
  return (
    <div className="flex h-dvh flex-col">
      <TopBar
        crumbs={[{ href: "/", label: "Playground" }, { href: "/design-system", label: "Design system" }, { label: "Pantheon storybook" }]}
        actions={
          <a href={STORYBOOK_SRC} target="_blank" rel="noopener" className="pt-btn pt-btn-outline pt-btn-sm shrink-0" title="Open the storybook on its own">
            <Icon name="open_in_new" size={18} />
            <span className="hidden sm:inline">Open full screen</span>
          </a>
        }
      />
      <StorybookFrame />
    </div>
  );
}
