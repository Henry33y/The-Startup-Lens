"use client";

import { motion } from "framer-motion";
import { Layers, MapPin, Search, X } from "lucide-react";
import Select from "@/components/shared/select/Select";
import {
  ALL_COUNTRIES,
  ALL_STAGES,
  JOURNEY_STAGES,
  SECTOR_CATEGORIES,
  getCountryFlag,
} from "@/data/startupTaxonomy";
import type {
  CategoryFilter,
  StageFilter,
} from "@/components/startups/directory/model/filterStartups";

const ACTIVE_PILL_ID = "startups-active-category";
const PILL_SPRING = { type: "spring", stiffness: 420, damping: 38 } as const;
const STAGE_OPTIONS = [
  { value: ALL_STAGES, label: ALL_STAGES },
  ...JOURNEY_STAGES.map((stage) => ({
    value: stage.stage,
    label: stage.label,
  })),
];

interface StartupFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  category: CategoryFilter;
  onCategoryChange: (value: CategoryFilter) => void;
  country: string;
  onCountryChange: (value: string) => void;
  countries: string[];
  stage: StageFilter;
  onStageChange: (value: StageFilter) => void;
  resultCount: number;
  totalCount: number;
  hasFilters: boolean;
  onReset: () => void;
}

export default function StartupFilterBar({
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
  country,
  onCountryChange,
  countries,
  stage,
  onStageChange,
  resultCount,
  totalCount,
  hasFilters,
  onReset,
}: StartupFilterBarProps) {
  const countryOptions = [
    { value: ALL_COUNTRIES, label: `🌍 ${ALL_COUNTRIES}` },
    ...countries.map((name) => ({
      value: name,
      label: `${getCountryFlag(name)} ${name}`,
    })),
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-3 lg:grid-cols-12">
        <div className="flex h-14 items-center gap-3 rounded-2xl border border-tsl-surface-border bg-tsl-surface px-5 transition-colors duration-200 focus-within:border-tsl-blue focus-within:ring-2 focus-within:ring-tsl-blue/30 lg:col-span-6">
          <Search className="h-4 w-4 shrink-0 text-tsl-blue" />
          <input
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by idea, city, or founder"
            aria-label="Search startups"
            className="min-h-11 w-full bg-transparent font-inter text-base text-tsl-white outline-none placeholder:text-tsl-grey/70 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery !== "" && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-tsl-grey transition-colors hover:text-tsl-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
          <Select
            value={country}
            onChange={onCountryChange}
            options={countryOptions}
            ariaLabel="Filter startups by country"
            icon={<MapPin className="h-3.5 w-3.5" />}
            buttonClassName="h-14 rounded-2xl"
          />
          <Select
            value={stage}
            onChange={(value) => onStageChange(value as StageFilter)}
            options={STAGE_OPTIONS}
            ariaLabel="Filter startups by stage"
            icon={<Layers className="h-3.5 w-3.5" />}
            buttonClassName="h-14 rounded-2xl"
          />
        </div>
      </div>

      <nav
        aria-label="Startup categories"
        className="no-scrollbar -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0"
      >
        <div className="flex w-max items-center gap-2">
          {SECTOR_CATEGORIES.map((item) => {
            const isActive = category === item;

            return (
              <button
                key={item}
                type="button"
                onClick={() => onCategoryChange(item)}
                aria-pressed={isActive}
                className={`relative inline-flex min-h-11 items-center rounded-full px-4 py-2 text-[11px] font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 ${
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
                <span className="relative">{item}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-tsl-dark-grey/60 pt-4">
        <p aria-live="polite" className="flex items-center gap-2 text-[11px] tracking-[0.01em] text-tsl-grey">
          <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
          Showing {resultCount} of {totalCount} startups
        </p>

        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[11px] tracking-[0.01em] text-tsl-grey transition-colors hover:text-tsl-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
          >
            <X className="h-3 w-3" />
            Resets
          </button>
        )}
      </div>
    </div>
  );
}
