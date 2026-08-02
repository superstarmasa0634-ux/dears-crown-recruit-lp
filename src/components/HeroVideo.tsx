type HeroVideoProps = {
  videoSrc: string;
  posterSrc?: string;
  preload?: "none" | "metadata" | "auto";
  durationSeconds?: number;
  ariaLabel: string;
  catchphrase: string;
  objectPosition?: string;
  children?: React.ReactNode;
};

export function HeroVideo({
  videoSrc,
  posterSrc,
  preload = "auto",
  ariaLabel,
  catchphrase,
  objectPosition = "center center",
  children,
}: HeroVideoProps) {
  return (
    <section id="top" aria-label={ariaLabel} className="overflow-hidden bg-[linear-gradient(135deg,#eee6dc_0%,#faf7f2_42%,#f4eee6_100%)] pt-[60px]">
      <div className="mx-auto grid min-h-[calc(100svh-60px)] w-full max-w-[960px] grid-cols-1 items-center sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8 sm:px-8">
        <div className="order-2 px-6 pb-14 pt-24 text-left text-[#27211c] sm:order-1 sm:px-0 sm:py-16">
          <h1 className="animate-hero whitespace-pre-line text-[1.55rem] font-light leading-[1.75] tracking-[0.1em] sm:text-[27px] sm:tracking-[0.08em]">
            {catchphrase}
          </h1>
        </div>

        <div className="order-1 mx-auto w-full bg-black sm:order-2 sm:w-auto sm:bg-transparent sm:pb-20">
          <div className="relative mx-auto aspect-[9/16] w-full bg-black sm:h-[min(104svh,960px)] sm:w-auto">
            <div className="absolute inset-0 overflow-hidden bg-black">
            <video
              className="absolute inset-0 h-full w-full object-contain"
              style={{ objectPosition }}
              autoPlay
              muted
              loop
              playsInline
              preload={preload}
              poster={posterSrc}
            >
              <source src={videoSrc} type="video/mp4" />
              お使いのブラウザは動画再生に対応していません。
            </video>
            <div className="pointer-events-none absolute inset-0 bg-black/[0.18]" aria-hidden="true" />
            <p className="pointer-events-none absolute inset-x-0 bottom-4 z-10 text-center text-[9px] tracking-[0.32em] text-white/65">
              SCROLL
            </p>
            </div>
            {children && (
              <div className="absolute inset-x-5 bottom-0 z-20 mx-auto max-w-[380px] translate-y-[62%]">
                <div className="animate-hero-delay">{children}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
