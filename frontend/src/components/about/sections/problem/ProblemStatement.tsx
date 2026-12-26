"use client";

import { SECTION_DEFAULTS } from "@/lib/content/siteContent";
import { useSiteSection } from "@/lib/content/useSiteSection";
import Reveal from "@/components/shared/motion/Reveal";

const PROBLEM_PARAGRAPHS = [
  {
    text: "Across Ghana and Africa, extraordinary ideas are being tested and iterated every single day.",
    lead: true,
  },
  {
    text: "Yet the existing media landscape predominantly concentrates on late-stage funding announcements, mega-rounds, and polished victory laps.",
    lead: false,
  },
  {
    text: "The critical inflection points — the scrappy initial prototypes, the tough pivots, the early community experiments, and the quiet milestones — happen entirely out of view.",
    lead: false,
  },
];

const QUOTE =
  "By the time a founder reaches the headlines, ninety percent of their formative journey has already passed unseen.";

export default function ProblemStatement() {
  const content = useSiteSection("about.problem", SECTION_DEFAULTS["about.problem"]);
  if (!content.visible) return null;
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <Reveal>
          <p className="flex items-center gap-3 text-[10px] tracking-[0.01em] text-tsl-grey">
            {content.eyebrow}
          </p>

          <h2 className="mt-5 max-w-5xl font-inter text-[clamp(2.2rem,5.2vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-tsl-white">
            {content.headlineLead}
            <br />
            <span className="text-tsl-blue">{content.headlineHighlight}</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 font-inter text-sm leading-relaxed text-tsl-white-soft/75 sm:text-base">
              {content.body ? <p className="text-base text-tsl-white/90 sm:text-lg">{content.body}</p> : null}
              {PROBLEM_PARAGRAPHS.map((paragraph) => (
                <p
                  key={paragraph.text}
                  className={
                    paragraph.lead
                      ? "text-base text-tsl-white/90 sm:text-lg"
                      : undefined
                  }
                >
                  {paragraph.text}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <blockquote className="border-l-2 border-tsl-blue pl-6 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-tsl-white sm:text-xl">
              &ldquo;{QUOTE}&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
