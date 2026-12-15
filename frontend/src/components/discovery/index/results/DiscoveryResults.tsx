"use client";

import { motion } from "framer-motion";
import DiscoveryCard from "@/components/discovery/cards/components/DiscoveryCard";
import {
  toBuilderEntry,
  toStartupEntry,
  toStoryEntry,
  type DiscoveryEntry,
} from "@/components/discovery/cards/model/discoveryEntries";
import ResultGroup from "@/components/discovery/index/results/ResultGroup";
import {
  PRIORITY_CARD_LIMIT,
  RESULT_GRID,
} from "@/components/discovery/index/results/model/resultLayout";
import type {
  DiscoveryFocus,
  DiscoveryResults,
} from "@/components/discovery/index/model/searchDiscovery";

const CARD_OFFSET_PX = 14;
const CARD_TRANSITION_SECONDS = 0.28;
const EASE = [0.16, 1, 0.3, 1] as const;

const FOCUS_TITLES: Record<DiscoveryFocus, string> = {
  all: "Everything",
  builders: "Builders",
  startups: "Ventures",
  stories: "Stories",
};

const SUGGESTED_TERMS = ["Fintech", "Solar", "Lagos", "Health", "Climate"];

interface DiscoveryResultsProps {
  query: string;
  focus: DiscoveryFocus;
  results: DiscoveryResults;
  onReset: () => void;
  onSuggest: (term: string) => void;
}

export default function DiscoveryResults({
  query,
  focus,
  results,
  onReset,
  onSuggest,
}: DiscoveryResultsProps) {
  const trimmedQuery = query.trim();

  const groups: { key: string; label: string; entries: DiscoveryEntry[] }[] = [
    {
      key: "builders",
      label: "Builders",
      entries: results.builders.map(toBuilderEntry),
    },
    {
      key: "startups",
      label: "Ventures",
      entries: results.startups.map(toStartupEntry),
    },
    {
      key: "stories",
      label: "Stories",
      entries: results.stories.map(toStoryEntry),
    },
  ];

  const flatEntries = groups.flatMap((group) => group.entries);
  const heading =
    trimmedQuery !== "" ? `\u201c${trimmedQuery}\u201d` : FOCUS_TITLES[focus];
  const countLabel = results.total === 1 ? "result" : "results";

  return (
    <motion.div
      initial={{ opacity: 0, y: CARD_OFFSET_PX }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: CARD_TRANSITION_SECONDS, ease: EASE }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-tsl-dark-grey/60 pb-6">
        <div>
          <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
            Index results
          </p>
          <h2 className="mt-2 font-inter text-2xl font-semibold tracking-[-0.03em] text-tsl-white sm:text-3xl">
            {heading}
          </h2>
        </div>

        <p className="text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
          {results.total} {countLabel} found
        </p>
      </div>

      {results.total === 0 ? (
        <div className="mt-10 rounded-[28px] bg-tsl-surface-elevated p-10 text-center sm:p-14">
          <p className="font-display text-xl font-bold uppercase text-tsl-white">
            Nothing under the lens for that
          </p>
          <p className="mx-auto mt-2 max-w-md font-inter text-sm leading-relaxed text-tsl-grey">
            Try a country, sector, founder, or a shorter phrase. Search covers
            every builder, venture, and story in the index.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {SUGGESTED_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onSuggest(term)}
                className="rounded-full bg-white/[0.06] px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] text-tsl-white transition-colors hover:bg-tsl-blue hover:text-tsl-black"
              >
                {term}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onReset}
            className="mt-8 rounded-full bg-tsl-blue px-5 py-2.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-tsl-black transition-colors hover:bg-tsl-white"
          >
            Clear search and focus
          </button>
        </div>
      ) : focus === "all" ? (
        <div className="mt-10 space-y-14">
          {groups.map((group) => (
            <ResultGroup
              key={group.key}
              label={group.label}
              entries={group.entries}
            />
          ))}
        </div>
      ) : (
        <div className={`mt-10 ${RESULT_GRID}`}>
          {flatEntries.map((entry, index) => (
            <DiscoveryCard
              key={`${entry.kind}-${entry.id}`}
              entry={entry}
              index={index}
              priority={index < PRIORITY_CARD_LIMIT}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
