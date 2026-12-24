"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  MAX_COMMAND_RESULTS,
  type CommandItem,
} from "@/components/landing/hero/command/data/search-index";

export function useCommandPalette(
  frameRef: React.RefObject<HTMLDivElement | null>,
  items: CommandItem[]
) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const matches = normalized
      ? items.filter((item) =>
          `${item.title} ${item.meta} ${item.kind}`
            .toLowerCase()
            .includes(normalized)
        )
      : items;

    return matches.slice(0, MAX_COMMAND_RESULTS);
  }, [query, items]);

  // A keyboard shortcut fired from the top of the page should still reveal
  // the product frame, so opening the palette brings it into the viewport.
  const revealFrame = () => {
    frameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const open = () => {
    setQuery("");
    setActiveIndex(0);
    setIsOpen(true);
    revealFrame();
  };

  const close = () => setIsOpen(false);

  const updateQuery = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  const selectResult = (index: number) => {
    const item = results[index];
    if (!item) return;
    setIsOpen(false);
    router.push(item.href);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!isOpen) {
          setQuery("");
          setActiveIndex(0);
          frameRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
        setIsOpen(!isOpen);
        return;
      }

      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((index) =>
          results.length > 0 ? (index + 1) % results.length : 0
        );
        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((index) =>
          results.length > 0
            ? (index - 1 + results.length) % results.length
            : 0
        );
        return;
      }

      if (event.key === "Enter") {
        event.preventDefault();
        const item = results[activeIndex];
        if (!item) return;
        setIsOpen(false);
        router.push(item.href);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, results, activeIndex, router, frameRef]);

  return {
    isOpen,
    query,
    results,
    activeIndex,
    open,
    close,
    updateQuery,
    selectResult,
    setActiveIndex,
  };
}
