import { Reveal } from "./Reveal";

type HostCallProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  body: string;
  linkLabel: string;
  href: string;
};

export function HostCall({ eyebrow, title, subtitle, body, linkLabel, href }: HostCallProps) {
  return (
    <section aria-labelledby="host-call-heading" className="py-8 sm:py-14">
      <Reveal>
        <div className="relative overflow-hidden border-y border-[#b99b68]/30 bg-[#171513] px-6 py-16 text-[#f8f3eb] sm:px-14 sm:py-24">
          <div className="absolute right-6 top-3 font-editorial text-[7rem] leading-none text-white/[0.025] sm:right-10 sm:text-[11rem]" aria-hidden="true">
            H
          </div>
          <div className="relative max-w-[610px]">
            <p className="text-[10px] tracking-[0.34em] text-[#c5a56d]">{eyebrow}</p>
            <h2 id="host-call-heading" className="font-editorial mt-5 text-[2.6rem] font-normal tracking-[0.08em] sm:text-[4rem]">
              {title}
            </h2>
            <p className="mt-3 text-sm tracking-[0.2em] text-[#d5bc91] sm:text-base">{subtitle}</p>
            <p className="mt-9 whitespace-pre-line text-[15px] leading-[2.15] tracking-[0.045em] text-white/70 sm:mt-12 sm:text-base">
              {body}
            </p>
            <a
              href={href}
              aria-label={`${linkLabel}をYouTubeで見る`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex min-h-12 items-center border border-[#c5a56d]/70 px-7 text-[11px] tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d9c19a] hover:bg-white/[0.04] sm:mt-12"
            >
              {linkLabel}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
