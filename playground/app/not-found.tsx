import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Page } from "@/components/Shell";

export default function NotFound() {
  return (
    <Page crumbs={[{ href: "/", label: "Playground" }, { label: "Not found" }]}>
      <div className="mt-8 flex flex-col items-start gap-4">
        <h1 className="text-display-m">This page isn&apos;t in the playground</h1>
        <p className="max-w-[560px] text-body-l text-text-secondary">It may have been renamed or hidden, or the link has a typo.</p>
        <Link href="/" className="pt-btn pt-btn-primary">
          <Icon name="home" size={20} />
          Back to the playground
        </Link>
      </div>
    </Page>
  );
}
