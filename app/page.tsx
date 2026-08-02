import { Fragment } from "react";
import { AgeGate } from "@/components/AgeGate";
import { CTA } from "@/components/CTA";
import { ApplicationCTA } from "@/components/ApplicationCTA";
import { EditorialStory } from "@/components/EditorialStory";
import { FixedCTA } from "@/components/FixedCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroVideo } from "@/components/HeroVideo";
import { HostCall } from "@/components/HostCall";
import { ImageSection } from "@/components/ImageSection";
import { Reveal } from "@/components/Reveal";
import { RecruitInformation } from "@/components/RecruitInformation";
import { Section } from "@/components/Section";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  const instagram = siteConfig.ctas.find((item) => item.id === "instagram");

  return (
    <>
      <AgeGate brandName={siteConfig.brand.name} />
      <Header
        brandName={siteConfig.brand.name}
        homeLabel={siteConfig.brand.homeLabel}
        navigation={siteConfig.navigation}
      />
      <main className="mx-auto min-h-dvh w-full max-w-[960px] bg-[#faf7f2] shadow-[0_0_50px_rgba(45,34,24,0.045)]">
        <HeroVideo {...siteConfig.hero}>
          <CTA items={siteConfig.ctas} stacked />
        </HeroVideo>

        <div className="mx-auto max-w-[900px] space-y-16 px-4 py-16 sm:space-y-28 sm:px-8 sm:py-28">
          {siteConfig.images.map(({ id, story, applicationCta, ...image }) => {
            const headingId = story || applicationCta ? `${id}-heading` : undefined;

            return (
              <Fragment key={id}>
                <section id={id} aria-labelledby={headingId} className="scroll-mt-20">
                  <ImageSection {...image} />
                  {story && headingId && (
                    <EditorialStory story={story} headingId={headingId} instagram={instagram} />
                  )}
                  {applicationCta && (
                    <ApplicationCTA
                      {...applicationCta}
                      headingId={`${id}-heading`}
                      items={siteConfig.ctas}
                    />
                  )}
                </section>
                {id === "benefits" && (
                  <RecruitInformation
                    {...siteConfig.recruitInformation}
                    ctas={siteConfig.ctas}
                  />
                )}
                {id === "philosophy" && <HostCall {...siteConfig.hostCall} />}
              </Fragment>
            );
          })}
        </div>

        <Section id="entry" className="px-5 pb-28 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
          <Reveal className="mx-auto max-w-[680px] text-center">
            <p className="editorial-eyebrow">{siteConfig.entry.eyebrow}</p>
            <h2 className="font-editorial mt-5 text-[1.65rem] font-normal leading-[1.65] tracking-[0.08em] text-[#2c251f] sm:text-[2.2rem]">
              {siteConfig.entry.title}
            </h2>
            <p className="mt-6 whitespace-pre-line text-[15px] leading-[2] tracking-[0.04em] text-black/55 sm:text-base">
              {siteConfig.entry.body}
            </p>
            <div className="mx-auto mt-10 max-w-[440px] sm:mt-12">
              <CTA items={siteConfig.ctas} stacked />
            </div>
          </Reveal>
        </Section>
      </main>
      <Footer brandName={siteConfig.brand.name} copyright={siteConfig.footer.copyright} />
      <FixedCTA items={siteConfig.ctas} />
    </>
  );
}
