"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionIntro from "@/components/landing/shared/SectionIntro";
import HighlightText from "@/components/shared/highlight/HighlightText";
import { INSIDE_FEATURES } from "@/components/landing/inside/data/features";
import InsideCard from "@/components/landing/inside/cards/components/InsideCard";
import type { FeatureVisualData } from "@/components/landing/inside/cards/components/FeatureVisual";
import { useInsideRail } from "@/components/landing/inside/state/useInsideRail";
import type { Builder, FounderDrop, JourneyEntry, Story } from "@/types";
import type { PublicStartup } from "@/lib/api/public";

interface InsideSectionProps {
  builders?: Builder[];
  startups?: PublicStartup[];
  stories?: Story[];
  drops?: FounderDrop[];
  journeys?: JourneyEntry[];
}

export default function InsideSection({
  builders = [],
  startups = [],
  stories = [],
  drops = [],
  journeys = [],
}: InsideSectionProps) {
  const { railRef, scrollByDirection } = useInsideRail();
  const primaryBuilder = builders.find((builder) => builder.featured) ?? builders[0];
  const primaryDrop = drops[0];

  const visualData: FeatureVisualData = {
    logSteps: journeys.map((entry) => ({
      id: entry.id,
      title: entry.title,
      date: entry.date,
    })),
    drop: primaryDrop
      ? {
          title: primaryDrop.title,
          founderName: primaryDrop.founderName,
          duration: primaryDrop.duration,
        }
      : undefined,
    startupRows: startups.slice(0, 3).map((startup) => ({
      id: startup.id,
      name: startup.name,
      meta: [startup.category, startup.city].filter(Boolean).join(" · "),
      stage: startup.stage,
    })),
    totalStartups: startups.length,
    builderSkills: primaryBuilder?.skills.slice(0, 4) ?? [],
    discoveryChips: Array.from(
      new Set([
        ...startups.flatMap((startup) =>
          startup.city ? [startup.city] : []
        ),
        ...startups.map((startup) => startup.stage),
        ...startups.map((startup) => startup.category),
      ])
    ).slice(0, 4),
    discoveryRows: [
      ...startups.slice(0, 2).map((startup) => ({
        id: startup.id,
        name: startup.name,
        meta: [startup.category, startup.city].filter(Boolean).join(" · "),
      })),
      ...stories.slice(0, 1).map((story) => ({
        id: story.id,
        name: story.title,
        meta: story.category,
      })),
    ],
  };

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
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#12202F]/15 text-[#12202F]/60 transition-colors hover:border-[#0277B6] hover:text-[#12202F]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection(1)}
              aria-label="Scroll features right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#12202F]/15 text-[#12202F]/60 transition-colors hover:border-[#0277B6] hover:text-[#12202F]"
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
            <InsideCard key={feature.id} feature={feature} data={visualData} />
          ))}
          <div className="w-6 shrink-0 sm:w-10" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
