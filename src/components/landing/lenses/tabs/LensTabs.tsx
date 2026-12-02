"use client";

import { motion } from "framer-motion";
import {
  LENS_VIEWS,
  type LensViewId,
} from "@/components/landing/lenses/data/lens-views";

const ACTIVE_PILL_ID = "lens-active-tab";
const PILL_SPRING = { type: "spring", stiffness: 420, damping: 38 } as const;

interface LensTabsProps {
  activeView: LensViewId;
  onSelect: (view: LensViewId) => void;
}

export default function LensTabs({ activeView, onSelect }: LensTabsProps) {
  return (
    <div
      className="mt-9 space-y-2"
      role="tablist"
      aria-label="Ways to view a builder"
    >
      {LENS_VIEWS.map((view) => {
        const Icon = view.icon;
        const isActive = view.id === activeView;

        return (
          <button
            key={view.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(view.id)}
            className="relative w-full rounded-2xl p-4 text-left"
          >
            {isActive && (
              <motion.span
                layoutId={ACTIVE_PILL_ID}
                transition={PILL_SPRING}
                className="absolute inset-0 rounded-2xl border border-tsl-blue/25 bg-tsl-blue/[0.05]"
              />
            )}

            <span className="relative block">
              <span className="flex items-center gap-3">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-300 ${
                    isActive
                      ? "border-tsl-blue/30 text-tsl-blue"
                      : "border-white/10 text-tsl-grey"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span>
                  <span
                    className={`block text-sm font-medium transition-colors duration-300 ${
                      isActive ? "text-tsl-white" : "text-tsl-white-soft/70"
                    }`}
                  >
                    {view.label}
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-tsl-grey/70">
                    {view.kicker}
                  </span>
                </span>
              </span>
              {isActive && (
                <span className="mt-3 block pl-11 font-inter text-xs leading-relaxed text-tsl-grey">
                  {view.description}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
