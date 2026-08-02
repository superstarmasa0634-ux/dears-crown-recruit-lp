import type { CtaItem } from "@/data/site";
import { CTA } from "./CTA";
import { Reveal } from "./Reveal";

type ApplicationCTAProps = {
  heading: string;
  body: string;
  headingId: string;
  items: readonly CtaItem[];
};

export function ApplicationCTA({ heading, body, headingId, items }: ApplicationCTAProps) {
  return (
    <Reveal>
      <div className="mx-auto max-w-[38rem] px-2 pb-3 pt-10 text-left sm:px-4 sm:pb-5 sm:pt-12">
        <h2 id={headingId} className="text-lg font-normal leading-[1.8] tracking-[0.08em] text-[#352e28] sm:text-xl">
          {heading}
        </h2>
        <p className="mt-5 max-w-[34rem] whitespace-pre-line text-[15px] leading-[2] tracking-[0.025em] text-black/60 sm:text-base">
          {body}
        </p>
        <div className="mt-8 max-w-[440px] sm:mt-9">
          <CTA items={items} stacked shortLabels />
        </div>
      </div>
    </Reveal>
  );
}
