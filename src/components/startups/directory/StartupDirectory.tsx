"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { StoryStartup } from "@/data/startupsStoryData";
import StartupCard from "@/components/startups/cards/StartupCard";
import StartupFilterBar from "@/components/startups/directory/filters/StartupFilterBar";
import useStartupFilters from "@/components/startups/directory/model/useStartupFilters";
import {
  filterStartups,
  type StartupFilterState,
} from "@/components/startups/directory/model/filterStartups";

const FILTER_OFFSET_PX = 14;
const FILTER_TRANSITION_SECONDS = 0.28;
const CARD_STAGGER_SECONDS = 0.03;
const CARD_STAGGER_MAX_SECONDS = 0.18;
const EASE = [0.16, 1, 0.3, 1] as const;

interface StartupDirectoryProps {
  startups: StoryStartup[];
  initialFilters: StartupFilterState;
}

export default function StartupDirectory({
  startups,
  initialFilters,
}: StartupDirectoryProps) {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedCountry,
    setSelectedCountry,
    selectedStage,
    setSelectedStage,
    hasFilters,
    resetFilters,
  } = useStartupFilters(initialFilters);

  const filteredStartups = useMemo(
    () =>
      filterStartups(startups, {
        query: searchQuery,
        category: selectedCategory,
        country: selectedCountry,
        stage: selectedStage,
      }),
    [
      startups,
      searchQuery,
      selectedCategory,
      selectedCountry,
      selectedStage,
    ]
  );

  return (
    <section
      id="directory"
      className="relative scroll-mt-24 pb-24 pt-16 sm:pb-32 sm:pt-20"
    >
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="border-b border-tsl-dark-grey/60 pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
                <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
                Directory
              </p>
              <h2 className="mt-2 font-inter text-3xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-4xl">
                All startups &amp; stories
              </h2>
            </div>
            <p className="rounded-full border border-tsl-surface-border bg-tsl-surface-elevated px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-tsl-blue">
              {filteredStartups.length}{" "}
              {filteredStartups.length === 1 ? "venture" : "ventures"}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <StartupFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            category={selectedCategory}
            onCategoryChange={setSelectedCategory}
            country={selectedCountry}
            onCountryChange={setSelectedCountry}
            stage={selectedStage}
            onStageChange={setSelectedStage}
            resultCount={filteredStartups.length}
            totalCount={startups.length}
            hasFilters={hasFilters}
            onReset={resetFilters}
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredStartups.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: FILTER_OFFSET_PX }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -FILTER_OFFSET_PX }}
                transition={{ duration: FILTER_TRANSITION_SECONDS, ease: EASE }}
                className="col-span-full rounded-[28px] bg-tsl-surface-elevated p-10 text-center sm:p-14"
              >
                <p className="font-display text-xl font-bold uppercase text-tsl-white">
                  No startups match those filters
                </p>
                <p className="mt-2 font-inter text-sm text-tsl-grey">
                  Try another city, stage, or a broader search.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-tsl-blue px-5 py-2.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-tsl-black transition-colors hover:bg-tsl-white"
                >
                  Reset all filters
                </button>
              </motion.div>
            ) : (
              filteredStartups.map((startup, index) => (
                <motion.div
                  key={startup.id}
                  layout
                  initial={{ opacity: 0, y: FILTER_OFFSET_PX }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: FILTER_TRANSITION_SECONDS,
                    delay: Math.min(
                      index * CARD_STAGGER_SECONDS,
                      CARD_STAGGER_MAX_SECONDS
                    ),
                    ease: EASE,
                  }}
                  className="h-full"
                >
                  <StartupCard
                    startup={startup}
                    index={index}
                    priority={index < 2}
                  />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
