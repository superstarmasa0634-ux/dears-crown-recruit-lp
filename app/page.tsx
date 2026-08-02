import { Fragment } from "react";
import { CTA } from "@/components/CTA";
import { ApplicationCTA } from "@/components/ApplicationCTA";
import { Description } from "@/components/Description";
import { FixedCTA } from "@/components/FixedCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroVideo } from "@/components/HeroVideo";
import { ImageSection } from "@/components/ImageSection";
import { Reveal } from "@/components/Reveal";
import { RecruitInformation } from "@/components/RecruitInformation";
import { Section } from "@/components/Section";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <Header
        brandName={siteConfig.brand.name}
        homeLabel={siteConfig.brand.homeLabel}
        navigation={siteConfig.navigation}
      />
      <main className="mx-auto min-h-dvh w-full max-w-[960px] bg-[#faf7f2] shadow-[0_0_50px_rgba(45,34,24,0.045)]">
        <HeroVideo {...siteConfig.hero}>
          <CTA items={siteConfig.ctas} stacked />
        </HeroVideo>

        <div className="mx-auto max-w-[880px] space-y-12 px-4 py-12 sm:space-y-[72px] sm:px-8 sm:py-[72px]">
          {siteConfig.images.map(({ id, htmlHeading, applicationCta, ...image }) => {
            const headingId = htmlHeading || applicationCta ? `${id}-heading` : undefined;

            return (
              <Fragment key={id}>
                <section id={id} aria-labelledby={headingId} className="scroll-mt-20">
                  <ImageSection {...image} />
                  {htmlHeading && (
                    <Reveal>
                      <Description title={htmlHeading} headingId={headingId} />
                    </Reveal>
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
              </Fragment>
            );
          })}
        </div>

        <Section id="entry" className="px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <Reveal className="mx-auto max-w-[440px]">
            <CTA items={siteConfig.ctas} stacked />
          </Reveal>
        </Section>
      </main>
      <Footer brandName={siteConfig.brand.name} copyright={siteConfig.footer.copyright} />
      <FixedCTA items={siteConfig.ctas} />
    </>
  );
}
