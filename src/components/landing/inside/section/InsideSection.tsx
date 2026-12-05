"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionIntro from "@/components/landing/shared/SectionIntro";
import HighlightText from "@/components/landing/shared/highlight/HighlightText";
import { INSIDE_FEATURES } from "@/components/landing/inside/data/features";
import InsideCard from "@/components/landing/inside/cards/components/InsideCard";
import { useInsideRail } from "@/components/landing/inside/state/useInsideRail";

export default function InsideSection() {
  const { railRef, scrollByDirection } = useInsideRail();

  return (
    <section className="relative bg-lens-cream py-24 sm:py-32">
      <div
        className="lens-split-wedge pointer-events-none absolute inset-0 bg-lens-cream-deep"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            surface="light"
            eyebrow="What's inside"
            title={
              <>
                Powerful ways in.
                <br />
                <HighlightText>All in one lens.</HighlightText>
              </>
            }
            description="Six ways to follow the work, built to be read in minutes and revisited as the story develops."
          />

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollByDirection(-1)}
              aria-label="Scroll features left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-tsl-black/15 text-tsl-black/50 transition-colors hover:border-tsl-blue hover:text-tsl-black"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection(1)}
              aria-label="Scroll features right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-tsl-black/15 text-tsl-black/50 transition-colors hover:border-tsl-blue hover:text-tsl-black"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="no-scrollbar -mr-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:-mr-10 lg:-mr-16 xl:-mr-20"
        >
          {INSIDE_FEATURES.map((feature) => (
            <InsideCard key={feature.id} feature={feature} />
          ))}
          <div className="w-6 shrink-0 sm:w-10" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
