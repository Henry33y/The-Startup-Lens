"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  BADGE_TEXT,
  DELETE_INTERVAL_MS,
  HOLD_AFTER_TYPING_MS,
  RESTART_DELAY_MS,
  TYPE_INTERVAL_MS,
} from "@/components/landing/hero/badge/data/copy";

type TypePhase = "typing" | "holding" | "deleting" | "restarting";

export function useTypewriter() {
  const reduceMotion = useReducedMotion();
  const [characterCount, setCharacterCount] = useState(0);
  const [phase, setPhase] = useState<TypePhase>("typing");

  useEffect(() => {
    if (reduceMotion) {
      setCharacterCount(BADGE_TEXT.length);
      setPhase("holding");
      return;
    }

    // Each phase owns its own delay, so the loop reads as write, hold for two
    // seconds, erase quickly, then start over instead of a hard reset.
    let delay = TYPE_INTERVAL_MS;
    if (phase === "holding") delay = HOLD_AFTER_TYPING_MS;
    if (phase === "deleting") delay = DELETE_INTERVAL_MS;
    if (phase === "restarting") delay = RESTART_DELAY_MS;

    const timer = setTimeout(() => {
      if (phase === "typing") {
        if (characterCount < BADGE_TEXT.length) {
          setCharacterCount((count) => count + 1);
        } else {
          setPhase("holding");
        }
        return;
      }

      if (phase === "holding") {
        setPhase("deleting");
        return;
      }

      if (phase === "deleting") {
        if (characterCount > 0) {
          setCharacterCount((count) => count - 1);
        } else {
          setPhase("restarting");
        }
        return;
      }

      setPhase("typing");
    }, delay);

    return () => clearTimeout(timer);
  }, [characterCount, phase, reduceMotion]);

  return BADGE_TEXT.slice(0, characterCount);
}
