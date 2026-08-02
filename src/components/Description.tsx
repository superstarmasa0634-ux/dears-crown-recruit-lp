type DescriptionProps = {
  eyebrow?: string;
  title?: string;
  body?: string;
  headingId?: string;
};

export function Description({ eyebrow, title, body, headingId }: DescriptionProps) {
  if (!eyebrow && !title && !body) return null;

  return (
    <div className="mx-auto max-w-[38rem] px-2 py-10 text-left sm:px-4 sm:py-12">
      {eyebrow && <p className="text-[10px] tracking-[0.3em] text-black/45">{eyebrow}</p>}
      {title && (
        <h2 id={headingId} className="text-base font-normal tracking-[0.22em] text-[#5b5046] sm:text-[17px]">
          {title}
        </h2>
      )}
      {body && <p className="mt-6 max-w-[34rem] whitespace-pre-line text-base leading-[2] tracking-[0.03em] text-black/60 sm:text-[17px]">{body}</p>}
    </div>
  );
}
