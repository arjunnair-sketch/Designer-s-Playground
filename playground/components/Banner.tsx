import { BannerArt } from "./BannerArt";

/**
 * The painted banner at the top of the home page and of every folder: a title
 * over brush strokes in the brand blue. `name` picks the painting, so each
 * folder keeps its own.
 */
export function Banner({ title, name, tall = false, children }: { title: string; name: string; tall?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`relative overflow-hidden rounded-large bg-[var(--banner-base)] ${tall ? "h-[200px] sm:h-[256px]" : "h-[176px] sm:h-[224px]"}`}>
      <BannerArt name={name} />
      <h1 className="absolute inset-0 flex items-center justify-center px-6 text-center text-display-l text-balance text-text-invert">{title}</h1>
      {children}
    </div>
  );
}
