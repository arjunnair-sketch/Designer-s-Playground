import { docByRoute } from "@/lib/hub";
import type { ProjectNotes } from "@/lib/types";

/** The side list for a project: its card, then its source notes. */
export function projectSide(project: ProjectNotes, current: string) {
  return [
    { href: project.route, label: "Project card", current: current === project.route },
    ...project.docs.map((route) => ({ href: route, label: docByRoute(route)?.title ?? route, current: current === route })),
  ];
}
