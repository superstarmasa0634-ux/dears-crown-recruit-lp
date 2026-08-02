import type { CtaItem } from "@/data/site";
import { CTA } from "./CTA";

type FixedCTAProps = {
  items: readonly CtaItem[];
};

export function FixedCTA({ items }: FixedCTAProps) {
  return (
    <aside aria-label="お問い合わせ" className="fixed inset-x-0 bottom-0 z-50 border-t border-black/[0.08] bg-[#faf7f2]/95 px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
      <div className="mx-auto w-full max-w-[560px]">
        <CTA items={items} compact />
      </div>
    </aside>
  );
}
