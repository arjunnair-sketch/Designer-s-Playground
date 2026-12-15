"use client";

import { useState } from "react";
import { Icon } from "./Icon";

/** Copies a link to this site (path given, the origin added in the browser). */
export function CopyLinkButton({ path, label = "Copy public link" }: { path: string; label?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    const url = new URL(path, window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };
  return (
    <button type="button" className="pt-btn pt-btn-outline pt-btn-sm" onClick={copy}>
      <Icon name={done ? "check" : "link"} size={18} />
      {done ? "Copied" : label}
    </button>
  );
}
