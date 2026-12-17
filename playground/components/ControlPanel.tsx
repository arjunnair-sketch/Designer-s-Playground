"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

export type Control =
  | { type: "choice"; key: string; label: string; options: { value: string | number; label: string }[] }
  | { type: "toggle"; key: string; label: string };

export type ControlValues = Record<string, string | number | boolean>;

/**
 * A small floating panel for the things a prototype lets you tune (speed,
 * thresholds, on/off switches), with Randomize and Reset. Choices use
 * Pantheon Segment Buttons and on/off uses a Switch: no sliders, because
 * Pantheon has none.
 *
 *   const [values, setValues] = useState(DEFAULTS);
 *   <ControlPanel controls={CONTROLS} values={values} defaults={DEFAULTS} onChange={setValues} />
 */
export function ControlPanel<V extends ControlValues>({
  title = "Tune this prototype",
  controls,
  values,
  defaults,
  onChange,
}: {
  title?: string;
  controls: Control[];
  values: V;
  defaults: V;
  onChange: (next: V) => void;
}) {
  // Open on larger screens; on a phone it would cover the prototype, so it starts as a button.
  // In a gallery card's live preview it doesn't show at all.
  const [open, setOpen] = useState<boolean | null>(null);
  const [inPreview, setInPreview] = useState(false);
  useEffect(() => {
    let preview = false;
    try {
      preview = Boolean(window.frameElement?.hasAttribute("data-thumbnail"));
    } catch {
      /* framed by another site: not a preview */
    }
    setInPreview(preview);
    setOpen(window.matchMedia("(min-width: 640px)").matches);
  }, []);
  const set =(key: string, value: string | number | boolean) => onChange({ ...values, [key]: value });
  const randomize = () => {
    const next: ControlValues = { ...values };
    for (const c of controls) {
      next[c.key] = c.type === "choice" ? c.options[Math.floor(Math.random() * c.options.length)].value : Math.random() < 0.5;
    }
    onChange(next as V);
  };

  if (open === null || inPreview) return null;
  if (!open) {
    return (
      <button type="button" className="pt-btn pt-btn-primary pt-btn-icon fixed bottom-4 right-4 z-50 shadow-elevation-3" aria-label={title} title={title} onClick={() => setOpen(true)}>
        <Icon name="tune" size={20} />
      </button>
    );
  }

  return (
    <section aria-label={title} className="fixed bottom-4 right-4 z-50 w-[320px] max-w-[calc(100vw-32px)] rounded-large border border-border-primary bg-surface-primary shadow-elevation-3">
      <header className="flex items-center gap-2 border-b border-border-primary py-2 pl-4 pr-2">
        <Icon name="tune" size={18} className="text-icon-brand" />
        <h2 className="flex-1 text-title-s">{title}</h2>
        <button type="button" className="pt-btn pt-btn-text pt-btn-xs pt-btn-icon" aria-label="Hide the panel" onClick={() => setOpen(false)}>
          <Icon name="close" size={16} />
        </button>
      </header>
      <div className="flex flex-col gap-4 p-4">
        {controls.map((c) =>
          c.type === "choice" ? (
            <div key={c.key} className="flex flex-col gap-2">
              <span className="text-label-m text-text-secondary">{c.label}</span>
              <div className="pt-segment self-start" role="group" aria-label={c.label}>
                {c.options.map((o) => (
                  <button key={String(o.value)} type="button" aria-pressed={values[c.key] === o.value} onClick={() => set(c.key, o.value)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <label key={c.key} className="flex cursor-pointer items-center justify-between gap-4">
              <span className="text-label-l">{c.label}</span>
              <button type="button" role="switch" aria-checked={Boolean(values[c.key])} className="pt-switch" onClick={() => set(c.key, !values[c.key])} />
            </label>
          ),
        )}
      </div>
      <footer className="flex gap-2 border-t border-border-primary p-2">
        <button type="button" className="pt-btn pt-btn-outline pt-btn-sm flex-1" onClick={randomize}>
          <Icon name="shuffle" size={18} />
          Randomize
        </button>
        <button type="button" className="pt-btn pt-btn-text pt-btn-sm flex-1" onClick={() => onChange(defaults)}>
          <Icon name="restart_alt" size={18} />
          Reset
        </button>
      </footer>
    </section>
  );
}
