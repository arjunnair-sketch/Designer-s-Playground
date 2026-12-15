import { docByRoute } from "@/lib/hub";
import type { Playbook } from "@/lib/types";

/** The side list for a playbook: its main page, its companion documents, then its other files. */
export function playbookSide(playbook: Playbook, current: string) {
  return [
    { href: playbook.route, label: "Overview", current: current === playbook.route },
    ...playbook.docs.map((route) => ({ href: route, label: docByRoute(route)?.title ?? route, current: current === route })),
    ...playbook.files.map((f) => ({ href: f.url, label: f.name, external: true })),
  ];
}
