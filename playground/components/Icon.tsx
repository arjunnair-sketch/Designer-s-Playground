type IconProps = {
  /** A Material Symbols name, e.g. "search", "arrow_back", "receipt_long". */
  name: string;
  /** Pantheon's Filled set, for selected or active states. */
  filled?: boolean;
  /** Pantheon icon widths: 16, 18, 20 (default) or 24. */
  size?: 16 | 18 | 20 | 24;
  className?: string;
  /** Give a label only when the icon means something on its own. */
  label?: string;
};

export function Icon({ name, filled = false, size = 20, className = "", label }: IconProps) {
  return (
    <span
      className={`ms${filled ? " ms-fill" : ""}${className ? ` ${className}` : ""}`}
      style={{ fontSize: size, width: size, height: size }}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      {name}
    </span>
  );
}
