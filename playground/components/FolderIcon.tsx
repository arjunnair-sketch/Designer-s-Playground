export type Paper = { kind: "ui" | "doc"; src?: string };

const TILT = ["-rotate-6", "rotate-3", "-rotate-1"];
const LEFT = ["left-[14px]", "left-[22px]", "left-[18px]"];

function PaperFace({ paper }: { paper: Paper }) {
  if (paper.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={paper.src} alt="" className="size-full object-cover object-top" />;
  }
  if (paper.kind === "ui") {
    return (
      <div className="flex size-full flex-col gap-1 p-1">
        <span className="block h-2 w-full rounded-[2px] bg-[var(--paper-tint)]" />
        <span className="flex gap-1">
          <span className="block h-4 flex-1 rounded-[2px] bg-[var(--paper-line)]" />
          <span className="block h-4 flex-1 rounded-[2px] bg-[var(--paper-line)]" />
        </span>
        <span className="block h-1 w-3/4 rounded-round bg-[var(--paper-line)]" />
        <span className="block h-1 w-1/2 rounded-round bg-[var(--paper-line)]" />
      </div>
    );
  }
  return (
    <div className="flex size-full flex-col gap-1 p-2">
      <span className="block h-1 w-1/2 rounded-round bg-[var(--paper-ink)] opacity-60" />
      {[100, 90, 96, 72, 88].map((w, i) => (
        <span key={i} className="block h-1 rounded-round bg-[var(--paper-line)]" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

/**
 * A folder drawn in the brand blue, with up to three pages peeking out of it:
 * screens for prototypes, text for documents. An empty folder shows no pages.
 */
export function FolderIcon({ papers }: { papers: Paper[] }) {
  return (
    <div className="relative h-[104px] w-[128px]" aria-hidden="true">
      <div className="absolute left-0 top-0 h-4 w-12 rounded-t-small bg-[var(--folder-back)]" />
      <div className="absolute inset-x-0 bottom-0 top-2 rounded-medium bg-[var(--folder-back)]" />
      {papers.slice(0, 3).map((paper, i) => (
        <div
          key={i}
          className={`absolute top-3 h-[64px] w-[92px] overflow-hidden rounded-[4px] border border-[var(--paper-line)] bg-[var(--paper)] transition-transform duration-200 ease-out group-hover:-translate-y-1 ${LEFT[i]} ${TILT[i]}`}
        >
          <PaperFace paper={paper} />
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-[68px] rounded-medium bg-[var(--folder-front)]" />
    </div>
  );
}
