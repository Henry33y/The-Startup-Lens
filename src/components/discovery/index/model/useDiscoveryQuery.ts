"use client";

import { useCallback, useEffect, useState } from "react";
import {
  normalizeDiscoveryState,
  type DiscoveryState,
} from "@/components/discovery/index/model/searchDiscovery";

const QUERY_PARAM = "q";
const FOCUS_PARAM = "focus";
const URL_UPDATE_DELAY_MS = 220;

// Discovery state lives in the URL so a copied link reproduces the exact
// search and focus. Writes go through the native History API after a short
// debounce, which Next syncs into the router without a server refetch on
// every keystroke.
export default function useDiscoveryQuery(initialState: DiscoveryState) {
  const [query, setQuery] = useState(initialState.query);
  const [focus, setFocus] = useState(initialState.focus);

  const isFiltering = query.trim() !== "" || focus !== "all";

  const reset = useCallback(() => {
    setQuery("");
    setFocus("all");
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();

    if (query.trim() !== "") params.set(QUERY_PARAM, query);
    if (focus !== "all") params.set(FOCUS_PARAM, focus);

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
  }, [query, focus]);

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const next = normalizeDiscoveryState({
        q: params.get(QUERY_PARAM) ?? undefined,
        focus: params.get(FOCUS_PARAM) ?? undefined,
      });

      setQuery(next.query);
      setFocus(next.focus);
    };

    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  return {
    query,
    setQuery,
    focus,
    setFocus,
    isFiltering,
    reset,
  };
}
