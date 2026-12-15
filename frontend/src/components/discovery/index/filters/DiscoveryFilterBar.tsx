"use client";

import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import type { DiscoveryFocus } from "@/components/discovery/index/model/searchDiscovery";

const ACTIVE_PILL_ID = "discovery-active-focus";
const PILL_SPRING = { type: "spring", stiffness: 420, damping: 38 } as const;

const FOCUS_TABS: { id: DiscoveryFocus; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "builders", label: "Builders" },
  { id: "startups", label: "Startups" },
  { id: "stories", label: "Stories" },
];

interface DiscoveryFilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  focus: DiscoveryFocus;
  onFocusChange: (value: DiscoveryFocus) => void;
  resultCount: number;
  totalCount: number;
  isFiltering: boolean;
  onReset: () => void;
}

export default function DiscoveryFilterBar({
  query,
  onQueryChange,
  focus,
  onFocusChange,
  resultCount,
  totalCount,
  isFiltering,
  onReset,
}: DiscoveryFilterBarProps) {
  return (
    <div className="space-y-4">
      <div className="flex h-14 items-center gap-3 rounded-2xl bg-tsl-surface-elevated px-5 transition-colors duration-300 focus-within:bg-[#111]">
        <Search className="h-4 w-4 shrink-0 text-tsl-blue" />

        <input
          type="text"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search builders, startups, stories, cities or sectors"
          aria-label="Search the discovery index"
          className="w-full bg-transparent font-inter text-sm text-tsl-white outline-none placeholder:text-tsl-grey/70"
        />

        {query !== "" && (
          <button
            type="button"
            onClick={() => onQueryChange("")}
            aria-label="Clear search"
            className="shrink-0 text-tsl-grey transition-colors hover:text-tsl-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <nav
          aria-label="Discovery focus"
          className="no-scrollbar -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0"
        >
          <div className="flex w-max items-center gap-2">
            {FOCUS_TABS.map((tab) => {
              const isActive = focus === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onFocusChange(tab.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-full px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActive
                      ? "text-tsl-black"
                      : "text-tsl-grey hover:bg-white/[0.04] hover:text-tsl-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={ACTIVE_PILL_ID}
                      transition={PILL_SPRING}
                      className="absolute inset-0 rounded-full bg-tsl-blue"
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
          <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
          {isFiltering ? (
            <>
              Showing{" "}
              <span className="text-tsl-white">{resultCount}</span> of{" "}
              {totalCount}
            </>
          ) : (
            <>{totalCount} entries on the index</>
          )}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-tsl-dark-grey/60 pt-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
          Try &ldquo;fintech&rdquo;, &ldquo;Lagos&rdquo;, or &ldquo;solar&rdquo;
        </p>

        {isFiltering && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-tsl-grey transition-colors hover:text-tsl-blue"
          >
            <X className="h-3 w-3" />
            Clear search and focus
          </button>
        )}
      </div>
    </div>
  );
}
