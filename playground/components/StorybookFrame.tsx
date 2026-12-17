"use client";

import { useEffect, useRef } from "react";

export const STORYBOOK_SRC = "/storybook/index.html";

/**
 * The Pantheon storybook (a static page copied from the hub's storybook/ folder)
 * inside the playground. It follows the playground's light or dark switch.
 */
export function StorybookFrame() {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    const sync = () => {
      const root = frame.contentDocument?.documentElement;
      if (!root) return;
      const theme = document.documentElement.getAttribute("data-theme");
      if (theme) root.setAttribute("data-theme", theme);
      else root.removeAttribute("data-theme");
    };
    sync();
    frame.addEventListener("load", sync);
    const watch = new MutationObserver(sync);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      frame.removeEventListener("load", sync);
      watch.disconnect();
    };
  }, []);

  return <iframe ref={ref} src={STORYBOOK_SRC} title="Pantheon storybook" className="min-h-0 w-full flex-1 border-0 border-t border-border-primary bg-surface-primary" />;
}
