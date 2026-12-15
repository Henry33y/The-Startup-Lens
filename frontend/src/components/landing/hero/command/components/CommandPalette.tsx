"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, Search } from "lucide-react";
import {
  COMMAND_PLACEHOLDER,
  EMPTY_RESULTS_LABEL,
  type CommandItem,
} from "@/components/landing/hero/command/data/search-index";

const PANEL_TRANSITION_SECONDS = 0.2;
const PANEL_OFFSET_PX = 8;

interface CommandPaletteProps {
  isOpen: boolean;
  query: string;
  results: CommandItem[];
  activeIndex: number;
  onQueryChange: (value: string) => void;
  onClose: () => void;
  onSelect: (index: number) => void;
  onHighlight: (index: number) => void;
}

export default function CommandPalette({
  isOpen,
  query,
  results,
  activeIndex,
  onQueryChange,
  onClose,
  onSelect,
  onHighlight,
}: CommandPaletteProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute inset-0 z-30 flex flex-col rounded-[22px] border border-tsl-blue/25 bg-[#070707] p-4"
          initial={{ opacity: 0, y: PANEL_OFFSET_PX }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: PANEL_OFFSET_PX }}
          transition={{ duration: PANEL_TRANSITION_SECONDS, ease: "easeOut" }}
          role="dialog"
          aria-label="Search the Lens"
        >
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
            <Search className="h-3.5 w-3.5 shrink-0 text-tsl-blue" />
            <input
              autoFocus
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder={COMMAND_PLACEHOLDER}
              aria-label="Search builders, startups, stories, or cities"
              className="w-full bg-transparent font-inter text-sm text-white outline-none placeholder:text-white/30"
            />
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded border border-white/15 px-1.5 py-0.5 text-[9px] uppercase text-white/40 transition-colors hover:border-white/40 hover:text-white/70"
            >
              esc
            </button>
          </div>

          <div className="mt-3 flex-1 space-y-1 overflow-y-auto">
            {results.length === 0 && (
              <p className="px-2 py-6 text-center font-inter text-xs text-white/40">
                {EMPTY_RESULTS_LABEL}
              </p>
            )}

            {results.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => onHighlight(index)}
                onClick={() => onSelect(index)}
                aria-current={index === activeIndex}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors duration-150 ${
                  index === activeIndex
                    ? "border-tsl-blue/30 bg-tsl-blue/[0.07]"
                    : "border-transparent hover:bg-white/[0.03]"
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-inter text-xs font-medium text-white/85">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[10px] text-white/35">
                    {item.meta}
                  </span>
                </span>
                <span
                  className={`shrink-0 text-[9px] uppercase tracking-[0.16em] ${
                    index === activeIndex ? "text-tsl-blue" : "text-white/30"
                  }`}
                >
                  {item.kind}
                </span>
                {index === activeIndex && (
                  <CornerDownLeft className="h-3 w-3 shrink-0 text-tsl-blue" />
                )}
              </button>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-3 text-[9px] uppercase tracking-[0.16em] text-white/30">
            <span>&uarr;&darr; navigate</span>
            <span>&crarr; open</span>
            <span className="ml-auto text-tsl-blue/60">Lens command</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
