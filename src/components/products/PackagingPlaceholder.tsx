import { LogoMark } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

interface PackagingPlaceholderProps {
  productName: string;
  productNameHi: string;
  categorySlug: string;
  placeholderLabel: string;
  className?: string;
}

/** Accent colour per category so the illustrated bags are easy to tell apart. */
const accents: Record<string, { bag: string; band: string }> = {
  "cattle-feed": { bag: "bg-brand-forest", band: "bg-brand-gold" },
  "dairy-feed": { bag: "bg-[#1f5f80]", band: "bg-brand-gold" },
  "calf-feed": { bag: "bg-brand-leaf", band: "bg-white" },
  supplements: { bag: "bg-[#7a4b1e]", band: "bg-brand-gold" },
};

/**
 * Illustrated feed-bag mock-up shown until real packaging photography exists.
 * Pure HTML/CSS (crisp at any size, bilingual text, no stock packaging).
 */
export function PackagingPlaceholder({
  productName,
  productNameHi,
  categorySlug,
  placeholderLabel,
  className,
}: PackagingPlaceholderProps) {
  const accent = accents[categorySlug] ?? accents["cattle-feed"];
  return (
    <div
      role="img"
      aria-label={`${productName} — ${placeholderLabel}`}
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#fffdf5_0%,#efe8d1_100%)]",
        className,
      )}
    >
      {/* Floor shadow */}
      <div aria-hidden="true" className="absolute bottom-[9%] h-4 w-[44%] rounded-[50%] bg-brand-ink/15 blur-md" />
      {/* Bag */}
      <div
        aria-hidden="true"
        className={cn(
          "relative flex h-[78%] w-[50%] max-w-44 flex-col items-center rounded-t-[10%] rounded-b-[6%] px-[6%] pt-[9%] text-center text-white shadow-lg shadow-brand-ink/20 transition-transform duration-500 group-hover/card:-translate-y-1",
          accent.bag,
        )}
      >
        {/* Stitched top seam */}
        <div className="absolute inset-x-[6%] top-[4%] border-t-2 border-dashed border-white/40" />
        <LogoMark className="size-[22%] min-w-7 rounded-sm ring-1 ring-white/30" />
        <p lang="en" className="mt-[8%] text-[0.55rem] font-semibold tracking-[0.12em] uppercase opacity-80 sm:text-[0.6rem]">
          Dhruv Pashu Aahar
        </p>
        <div className={cn("mt-[10%] w-[120%] py-[6%]", accent.band)}>
          <p lang="en" className="px-2 text-[0.7rem] leading-tight font-bold text-brand-ink sm:text-xs">{productName}</p>
          <p lang="hi" className="mt-0.5 px-2 font-hindi text-[0.65rem] leading-tight font-medium text-brand-ink/80">
            {productNameHi}
          </p>
        </div>
        {/* Side folds */}
        <div className="absolute inset-y-[6%] left-0 w-[6%] bg-black/10" />
        <div className="absolute inset-y-[6%] right-0 w-[6%] bg-white/10" />
      </div>
      <span className="absolute top-3 left-3 rounded-button bg-white/85 px-2 py-0.5 text-[0.7rem] font-medium text-brand-muted">
        {placeholderLabel}
      </span>
    </div>
  );
}
