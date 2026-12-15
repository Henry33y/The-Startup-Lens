"use client";

import { useRef } from "react";

const SCROLL_STEP_PX = 360;

export function useInsideRail() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByDirection = (direction: -1 | 1) => {
    railRef.current?.scrollBy({
      left: direction * SCROLL_STEP_PX,
      behavior: "smooth",
    });
  };

  return { railRef, scrollByDirection };
}
