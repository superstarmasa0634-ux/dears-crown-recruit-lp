import type { CtaItem, ImageContent } from "@/data/site";
import { Reveal } from "./Reveal";

type EditorialStoryProps = {
  story: NonNullable<ImageContent["story"]>;
  headingId: string;
  instagram?: CtaItem;
};

export function EditorialStory({ story, headingId, instagram }: EditorialStoryProps) {
  return (
    <Reveal>
      <div className="editorial-copy mx-auto max-w-[680px] px-1 pb-3 pt-10 sm:px-5 sm:pb-6 sm:pt-14">
        <p className="editorial-eyebrow">{story.eyebrow}</p>
        <h2 id={headingId} className="editorial-title mt-4">
          {story.title}
        </h2>
        <p className="editorial-body mt-6 whitespace-pre-line sm:mt-8">{story.body}</p>
        {story.instagramCtaLabel && instagram && (
          <a
            href={instagram.href}
            aria-label={story.instagramCtaLabel}
            target="_blank"
            rel="noopener noreferrer"
            className="benefits-cta mt-9 flex min-h-[64px] w-full items-center justify-between px-5 sm:mt-11 sm:min-h-[68px] sm:px-7"
          >
            <span>{story.instagramCtaLabel}</span>
            <span aria-hidden="true" className="benefits-cta-arrow ml-4 flex size-8 shrink-0 items-center justify-center rounded-full border border-white/35">
              →
            </span>
          </a>
        )}
      </div>
    </Reveal>
  );
}
