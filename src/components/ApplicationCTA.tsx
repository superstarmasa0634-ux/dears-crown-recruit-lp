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
      <div className="mx-auto max-w-[680px] px-1 pb-3 pt-10 text-left sm:px-5 sm:pb-6 sm:pt-14">
        <h2 id={headingId} className="font-editorial text-[1.45rem] font-normal leading-[1.7] tracking-[0.055em] text-[#352e28] sm:text-[2rem]">
          {heading}
        </h2>
        <p className="mt-6 max-w-[36rem] whitespace-pre-line text-[15px] leading-[2.12] tracking-[0.035em] text-black/60 sm:mt-8 sm:text-base sm:leading-[2.2]">
          {body}
        </p>
        <div className="mt-9 max-w-[440px] sm:mt-11">
          <CTA items={items} stacked shortLabels />
        </div>
      </div>
    </Reveal>
  );
}
