import { Reveal } from "./Reveal";

type HostCallProps = {
  title: string;
  subtitle: string;
  body: string;
  linkLabel: string;
  linkCaption: string;
  href: string;
};

export function HostCall({ title, subtitle, body, linkLabel, linkCaption, href }: HostCallProps) {
  return (
    <section aria-labelledby="host-call-heading" className="pb-4 pt-10 sm:pb-8 sm:pt-16">
      <Reveal>
        <div className="mx-auto max-w-[680px] border-t border-[#b99b68]/30 px-1 py-12 sm:px-5 sm:py-20">
          <div className="max-w-[610px]">
            <h2 id="host-call-heading" className="font-editorial text-[11px] font-normal tracking-[0.34em] text-[#9a7848] sm:text-xs">
              {title}
            </h2>
            <h3 className="font-editorial mt-5 text-[1.7rem] font-normal leading-[1.6] tracking-[0.06em] text-[#2d2722] sm:text-[2.25rem]">
              {subtitle}
            </h3>
            <p className="mt-8 whitespace-pre-line text-[15px] leading-[2.15] tracking-[0.04em] text-black/60 sm:mt-10 sm:text-base sm:leading-[2.2]">
              {body}
            </p>
            <a
              href={href}
              aria-label={`${linkLabel}をYouTubeで見る`}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 flex min-h-[76px] w-full max-w-[430px] items-center gap-4 bg-[#ff0033] px-5 text-white shadow-[0_5px_18px_rgba(174,0,28,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e6002e] hover:shadow-[0_9px_24px_rgba(174,0,28,0.24)] sm:mt-12 sm:min-h-[82px] sm:px-6"
            >
              <span className="flex h-9 w-12 shrink-0 items-center justify-center rounded-[9px] bg-white" aria-hidden="true">
                <span className="ml-0.5 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-[#ff0033]" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-medium tracking-[0.08em] sm:text-sm">{linkLabel}</span>
                <span className="mt-1 block text-[10px] tracking-[0.12em] text-white/75">{linkCaption}</span>
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
