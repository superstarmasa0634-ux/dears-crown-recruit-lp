import type { CtaItem } from "@/data/site";

type CTAProps = {
  items: readonly CtaItem[];
  compact?: boolean;
  stacked?: boolean;
  onDark?: boolean;
  shortLabels?: boolean;
};

export function CTA({ items, compact = false, stacked = false, onDark = false, shortLabels = false }: CTAProps) {
  return (
    <div className={`grid ${stacked ? "grid-cols-1" : "grid-cols-2"} ${compact ? "gap-2" : "gap-3"}`}>
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          aria-label={item.ariaLabel}
          target="_blank"
          rel="noopener noreferrer"
          className={`cta-button flex items-center justify-center border text-center shadow-[0_2px_8px_rgba(30,24,19,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_7px_18px_rgba(30,24,19,0.09)] ${
            item.variant === "primary"
              ? onDark
                ? "border-[#f8f4ee] bg-[#f8f4ee] text-[#1b1713] hover:border-white hover:bg-white"
                : "border-[#1b1713] bg-[#1b1713] text-white hover:bg-[#352d26]"
              : onDark
                ? "border-white/65 bg-black/10 text-white hover:border-white hover:bg-white/10"
                : "border-[#7d7165] bg-transparent text-[#2c251f] hover:border-[#2c251f] hover:bg-white/50"
          } ${compact ? "min-h-9 whitespace-nowrap px-1 text-[9px] tracking-normal min-[360px]:px-2 min-[360px]:text-[10px] sm:text-xs sm:tracking-[0.04em]" : "min-h-[52px] px-5 text-[11px] tracking-[0.13em] sm:text-xs"}`}
        >
          {compact || shortLabels ? item.shortLabel : item.label}
        </a>
      ))}
    </div>
  );
}
