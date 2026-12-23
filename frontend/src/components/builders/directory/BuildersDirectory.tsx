"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Search, X } from "lucide-react";
import { Builder } from "@/types";
import BuilderCard from "@/components/builders/cards/BuilderCard";
import Select from "@/components/shared/select/Select";
import { ALL_FILTER, STAGE_FILTERS } from "@/components/builders/directory/data/stages";
import useDirectoryFilters, {
  type DirectoryInitialFilters,
} from "@/components/builders/directory/model/useDirectoryFilters";

interface BuildersDirectoryProps {
  builders: Builder[];
  initialFilters: DirectoryInitialFilters;
}

const ACTIVE_PILL_ID = "builders-active-stage";
const FILTER_OFFSET_PX = 14;
const FILTER_TRANSITION_SECONDS = 0.28;
const PILL_SPRING = { type: "spring", stiffness: 420, damping: 38 } as const;
const EASE = [0.16, 1, 0.3, 1] as const;

export default function BuildersDirectory({
  builders,
  initialFilters,
}: BuildersDirectoryProps) {
  const countries = useMemo(() => {
    const list = Array.from(new Set(builders.map((builder) => builder.country)));
    return ["All", ...list.sort()];
  }, [builders]);

  const {
    searchQuery,
    setSearchQuery,
    selectedStage,
    setSelectedStage,
    selectedCountry,
    setSelectedCountry,
    hasFilters,
    resetFilters,
  } = useDirectoryFilters(initialFilters, countries);

  const filteredBuilders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return builders.filter((builder) => {
      const matchesSearch =
        query === "" ||
        builder.displayName.toLowerCase().includes(query) ||
        builder.role.toLowerCase().includes(query) ||
        builder.startupName.toLowerCase().includes(query) ||
        builder.skills.some((skill) => skill.toLowerCase().includes(query)) ||
        builder.country.toLowerCase().includes(query) ||
        (builder.city ?? "").toLowerCase().includes(query);

      const matchesStage =
        selectedStage === ALL_FILTER ||
        builder.stage.toLowerCase() === selectedStage.toLowerCase();

      const matchesCountry =
        selectedCountry === ALL_FILTER ||
        builder.country.toLowerCase() === selectedCountry.toLowerCase();

      return matchesSearch && matchesStage && matchesCountry;
    });
  }, [builders, searchQuery, selectedStage, selectedCountry]);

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
                All profiles
              </h2>
            </div>
            <p aria-live="polite" className="text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
              Showing {filteredBuilders.length}{" "}
              {filteredBuilders.length === 1 ? "builder" : "builders"}
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex min-h-14 items-center gap-3 rounded-2xl border border-tsl-surface-border bg-tsl-surface px-5 transition-colors duration-200 focus-within:border-tsl-blue focus-within:ring-2 focus-within:ring-tsl-blue/30">
            <Search className="h-4 w-4 shrink-0 text-tsl-blue" />
            <input
              type="search"
              autoComplete="off"
              enterKeyHint="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by name, company, skill, city or country"
              aria-label="Search builders"
              className="min-h-11 w-full bg-transparent font-inter text-base text-tsl-white outline-none placeholder:text-tsl-grey/70 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery !== "" && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-tsl-grey transition-colors hover:text-tsl-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <nav
              aria-label="Builder stages"
              className="no-scrollbar -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0"
            >
              <div className="flex w-max items-center gap-2">
                {STAGE_FILTERS.map((stage) => {
                  const isActive = selectedStage === stage;

                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setSelectedStage(stage)}
                      aria-pressed={isActive}
                      className={`relative inline-flex min-h-11 items-center rounded-full px-4 py-2 text-[11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                        isActive
                          ? "text-white font-bold"
                          : "border border-tsl-surface-border bg-tsl-surface text-tsl-grey hover:border-tsl-blue hover:text-tsl-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={ACTIVE_PILL_ID}
                          transition={PILL_SPRING}
                          className="absolute inset-0 rounded-full bg-tsl-blue"
                        />
                      )}
                      <span className="relative">{stage}</span>
                    </button>
                  );
                })}
              </div>
            </nav>

            <div className="flex items-center gap-3">
              <Select
                buttonClassName="min-h-11"
                value={selectedCountry}
                onChange={setSelectedCountry}
                options={countries.map((country) => ({
                  value: country,
                  label: country,
                }))}
                ariaLabel="Filter builders by country"
                icon={<MapPin className="h-3.5 w-3.5" />}
                className="w-44"
              />

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[11px] uppercase tracking-[0.16em] text-tsl-grey transition-colors hover:text-tsl-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
                >
                  <X className="h-3 w-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredBuilders.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: FILTER_OFFSET_PX }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -FILTER_OFFSET_PX }}
                transition={{ duration: FILTER_TRANSITION_SECONDS, ease: EASE }}
                className="col-span-full rounded-[28px] bg-tsl-surface-elevated p-10 text-center sm:p-14"
              >
                <p className="font-display text-xl font-bold uppercase text-tsl-white">
                  No builders match your criteria
                </p>
                <p className="mt-2 font-inter text-sm text-tsl-grey">
                  Try loosening your filters or searching for another skill.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex min-h-11 items-center rounded-full bg-tsl-blue px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-tsl-black transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
                >
                  Reset all filters
                </button>
              </motion.div>
            ) : (
              filteredBuilders.map((builder, index) => (
                <motion.div
                  key={builder.id}
                  layout
                  initial={{ opacity: 0, y: FILTER_OFFSET_PX }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: FILTER_TRANSITION_SECONDS,
                    delay: Math.min(index * 0.03, 0.18),
                    ease: EASE,
                  }}
                  className="h-full"
                >
                  <BuilderCard
                    builder={builder}
                    index={index}
                    priority={index < 3}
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
