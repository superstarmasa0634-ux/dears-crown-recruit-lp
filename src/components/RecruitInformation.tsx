import type { CtaItem, RecruitInformationGroup } from "@/data/site";
import { CTA } from "./CTA";
import { Reveal } from "./Reveal";

type RecruitInformationProps = {
  eyebrow: string;
  title: string;
  groups: readonly RecruitInformationGroup[];
  ctas: readonly CtaItem[];
};

export function RecruitInformation({ eyebrow, title, groups, ctas }: RecruitInformationProps) {
  return (
    <section id="recruit-information" aria-labelledby="recruit-information-heading" className="scroll-mt-20 py-8 sm:py-12">
      <Reveal>
        <header className="pb-10 sm:pb-14">
          <p className="text-[11px] tracking-[0.3em] text-[#9a8258] sm:text-xs">{eyebrow}</p>
          <h2 id="recruit-information-heading" className="mt-4 text-[22px] font-light tracking-[0.16em] text-[#2d2722] sm:text-2xl">
            {title}
          </h2>
        </header>
      </Reveal>

      <div className="grid grid-cols-1 gap-x-16 sm:grid-cols-2">
        {groups.map((group) => (
          <Reveal key={group.label}>
            <div className="border-t border-[#bda77d]/30 py-8 sm:min-h-[190px] sm:py-9">
              <h3 className="text-base font-normal tracking-[0.14em] text-[#967b4f] sm:text-[17px]">{group.label}</h3>
              <div className="mt-5 space-y-1.5 text-[15px] leading-[1.95] tracking-[0.025em] text-[#403831] sm:text-base">
                {group.lines.map((line, index) =>
                  group.href && index === group.lines.length - 1 ? (
                    <a key={line} href={group.href} className="inline-block transition-opacity hover:opacity-55">
                      {line}
                    </a>
                  ) : (
                    <p key={line}>{line}</p>
                  ),
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-14 max-w-[440px] sm:mt-20">
        <CTA items={ctas} stacked shortLabels />
      </Reveal>
    </section>
  );
}
