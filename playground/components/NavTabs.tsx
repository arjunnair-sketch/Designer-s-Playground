"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const SECTIONS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/prototypes", label: "Prototypes" },
  { href: "/playbooks", label: "Playbooks" },
  { href: "/projects", label: "Projects" },
  { href: "/assets", label: "Assets" },
  { href: "/references", label: "References" },
  { href: "/research", label: "Research" },
];

export function NavTabs() {
  const pathname = usePathname();
  const current = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  return (
    <nav className="pt-tabs -mb-px" aria-label="Playground sections">
      {SECTIONS.map((s) => (
        <Link key={s.href} href={s.href} className="pt-tab" aria-current={current(s.href) ? "page" : undefined}>
          {s.label}
        </Link>
      ))}
    </nav>
  );
}
