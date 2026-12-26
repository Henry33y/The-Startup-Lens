"use client";

import { SECTION_DEFAULTS } from "@/lib/content/siteContent";
import { useSiteSection } from "@/lib/content/useSiteSection";
import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import Reveal from "@/components/shared/motion/Reveal";

const QUOTE =
  "We don't just cover the ecosystem. We help make it visible.";

const MISSION =
  "Give early-stage builders visibility by documenting their journeys and connecting people around the work — Ghana first.";

const VISION =
  "Grow from Ghana's founding cohort into a trusted record of founders and startups across Africa.";

export default function IdentitySection() {
  const content = useSiteSection("about.identity", SECTION_DEFAULTS["about.identity"]);
  if (!content.visible) return null;
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={`${content.headlineLead} ${content.headlineHighlight}`}
          description={content.body}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <blockquote className="border-l-2 border-tsl-blue pl-6 font-display text-2xl font-bold leading-[1.12] tracking-[-0.02em] text-tsl-blue sm:text-3xl">
              &ldquo;{QUOTE}&rdquo;
            </blockquote>

            <p className="mt-6 max-w-2xl font-inter text-sm leading-relaxed text-tsl-white-soft/75 sm:text-base">
              Media is one way we tell stories, but the platform is built
              around real builders, their progress, and the connections that
              help them grow.
            </p>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="rounded-[24px] bg-tsl-surface-elevated p-6 sm:p-7">
                <p className="text-[10px] tracking-[0.01em] text-tsl-blue">
                  Our mission
                </p>
                <p className="mt-3 font-inter text-base leading-relaxed text-tsl-white-soft/80 sm:text-lg">
                  {MISSION}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-[24px] bg-tsl-surface-elevated p-6 sm:p-7">
                <p className="text-[10px] tracking-[0.01em] text-tsl-blue">
                  Our vision
                </p>
                <p className="mt-3 font-inter text-base leading-relaxed text-tsl-white-soft/80 sm:text-lg">
                  {VISION}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
