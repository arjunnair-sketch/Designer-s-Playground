"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

const KEY = "petpooja-playground-theme";

/** Switches the playground between its light and dark theme, and remembers the choice. */
export function ThemeToggle({ onBanner = false }: { onBanner?: boolean }) {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  useEffect(() => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"), []);

  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private window: the choice lasts until the page closes */
    }
    setTheme(next);
  };

  const label = theme === "dark" ? "Switch to the light theme" : "Switch to the dark theme";
  return (
    <button
      type="button"
      onClick={flip}
      aria-label={label}
      title={label}
      className={
        onBanner
          ? "pt-btn pt-btn-sm pt-btn-icon bg-transparent text-icon-invert hover:bg-[rgba(255,255,255,0.12)]"
          : "pt-btn pt-btn-sm pt-btn-icon bg-transparent text-icon-primary hover:bg-surface-tertiary"
      }
    >
      <Icon name={theme === "dark" ? "dark_mode" : "light_mode"} size={20} />
    </button>
  );
}
