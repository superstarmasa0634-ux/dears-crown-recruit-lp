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
    <section id="recruit-information" aria-labelledby="recruit-information-heading" className="scroll-mt-20 py-10 sm:py-16">
      <Reveal>
        <header className="border-b border-[#b99b68]/35 pb-10 sm:pb-14">
          <p className="font-editorial text-[10px] tracking-[0.32em] text-[#9a8258] sm:text-[11px]">{eyebrow}</p>
          <h2 id="recruit-information-heading" className="font-editorial mt-4 text-[1.7rem] font-normal tracking-[0.1em] text-[#2d2722] sm:text-[2.15rem]">
            {title}
          </h2>
        </header>
      </Reveal>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
        {groups.map((group, index) => (
          <Reveal key={group.label}>
            <article className="group h-full border border-[#bda77d]/25 bg-white/35 px-5 py-7 transition-colors duration-500 hover:border-[#b49a6d]/45 hover:bg-white/50 sm:min-h-[220px] sm:px-7 sm:py-8">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-base font-normal tracking-[0.14em] text-[#68563d] sm:text-[17px]">{group.label}</h3>
                <span aria-hidden="true" className="font-editorial flex size-8 shrink-0 items-center justify-center rounded-full border border-[#bda77d]/40 text-[10px] tracking-[0.08em] text-[#a08457]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-7 space-y-1.5 text-[15px] leading-[2] tracking-[0.025em] text-[#403831] sm:text-base">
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
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-16 max-w-[440px] sm:mt-24">
        <CTA items={ctas} stacked shortLabels />
      </Reveal>
    </section>
  );
}
