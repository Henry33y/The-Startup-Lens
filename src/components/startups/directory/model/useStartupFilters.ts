"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ALL_CATEGORIES,
  ALL_COUNTRIES,
  ALL_STAGES,
  normalizeStartupFilters,
  type StartupFilterState,
} from "@/components/startups/directory/model/filterStartups";

const QUERY_PARAM = "q";
const CATEGORY_PARAM = "category";
const COUNTRY_PARAM = "country";
const STAGE_PARAM = "stage";
const URL_UPDATE_DELAY_MS = 220;

// Filters live in the URL so a copied link reproduces the exact view. Writes go
// through the native History API after a short debounce, which Next syncs into
// the router without triggering a server refetch on every keystroke.
export default function useStartupFilters(initialFilters: StartupFilterState) {
  const [searchQuery, setSearchQuery] = useState(initialFilters.query);
  const [selectedCategory, setSelectedCategory] = useState(
    initialFilters.category
  );
  const [selectedCountry, setSelectedCountry] = useState(
    initialFilters.country
  );
  const [selectedStage, setSelectedStage] = useState(initialFilters.stage);

  const hasFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== ALL_CATEGORIES ||
    selectedCountry !== ALL_COUNTRIES ||
    selectedStage !== ALL_STAGES;

  const resetFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory(ALL_CATEGORIES);
    setSelectedCountry(ALL_COUNTRIES);
    setSelectedStage(ALL_STAGES);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();

    if (searchQuery.trim() !== "") params.set(QUERY_PARAM, searchQuery);
    if (selectedCategory !== ALL_CATEGORIES) {
      params.set(CATEGORY_PARAM, selectedCategory);
    }
    if (selectedCountry !== ALL_COUNTRIES) {
      params.set(COUNTRY_PARAM, selectedCountry);
    }
    if (selectedStage !== ALL_STAGES) params.set(STAGE_PARAM, selectedStage);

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
  }, [searchQuery, selectedCategory, selectedCountry, selectedStage]);

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const next = normalizeStartupFilters({
        q: params.get(QUERY_PARAM) ?? undefined,
        category: params.get(CATEGORY_PARAM) ?? undefined,
        country: params.get(COUNTRY_PARAM) ?? undefined,
        stage: params.get(STAGE_PARAM) ?? undefined,
      });

      setSearchQuery(next.query);
      setSelectedCategory(next.category);
      setSelectedCountry(next.country);
      setSelectedStage(next.stage);
    };

    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  return {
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
  };
}
