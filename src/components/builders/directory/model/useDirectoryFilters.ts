"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ALL_FILTER,
  STAGE_FILTERS,
  type StageFilter,
} from "@/components/builders/directory/data/stages";

const SEARCH_PARAM = "q";
const STAGE_PARAM = "stage";
const COUNTRY_PARAM = "country";
const URL_UPDATE_DELAY_MS = 220;

export interface DirectoryInitialFilters {
  query: string;
  stage: string;
  country: string;
}

function parseStage(value: string | null): StageFilter {
  return (
    STAGE_FILTERS.find(
      (stage) => stage.toLowerCase() === (value ?? "").toLowerCase()
    ) ?? ALL_FILTER
  );
}

function parseCountry(value: string | null, available: string[]): string {
  if (value && available.includes(value)) return value;
  return ALL_FILTER;
}

// The URL is the shareable source of truth. Filters are hydrated from the
// server on first load and written back with the native History API, which
// Next syncs into the router without triggering a refetch.
export default function useDirectoryFilters(
  initialFilters: DirectoryInitialFilters,
  availableCountries: string[]
) {
  const [searchQuery, setSearchQuery] = useState(initialFilters.query);
  const [selectedStage, setSelectedStage] = useState<StageFilter>(() =>
    parseStage(initialFilters.stage)
  );
  const [selectedCountry, setSelectedCountry] = useState(() =>
    parseCountry(initialFilters.country, availableCountries)
  );

  const hasFilters =
    searchQuery.trim() !== "" ||
    selectedStage !== ALL_FILTER ||
    selectedCountry !== ALL_FILTER;

  const resetFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedStage(ALL_FILTER);
    setSelectedCountry(ALL_FILTER);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();

    if (searchQuery.trim() !== "") params.set(SEARCH_PARAM, searchQuery);
    if (selectedStage !== ALL_FILTER) params.set(STAGE_PARAM, selectedStage);
    if (selectedCountry !== ALL_FILTER) params.set(COUNTRY_PARAM, selectedCountry);

    const nextSearch = params.toString();

    const timeout = setTimeout(() => {
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      const nextUrl = `${window.location.pathname}${
        nextSearch ? `?${nextSearch}` : ""
      }${window.location.hash}`;

      if (nextUrl === currentUrl) return;

      window.history.replaceState(null, "", nextUrl);
    }, URL_UPDATE_DELAY_MS);

    return () => clearTimeout(timeout);
  }, [searchQuery, selectedStage, selectedCountry]);

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      setSearchQuery(params.get(SEARCH_PARAM) ?? "");
      setSelectedStage(parseStage(params.get(STAGE_PARAM)));
      setSelectedCountry(parseCountry(params.get(COUNTRY_PARAM), availableCountries));
    };

    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [availableCountries]);

  return {
    searchQuery,
    setSearchQuery,
    selectedStage,
    setSelectedStage,
    selectedCountry,
    setSelectedCountry,
    hasFilters,
    resetFilters,
  };
}
