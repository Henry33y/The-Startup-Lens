"use client";

import type { JourneyEntry } from "@/types";

interface BuildLogListProps {
  logs: JourneyEntry[];
}

// The page prepends new entries after createJourneyApi resolves, so this list
// renders the already sorted workspace state without refetching the timeline.
const BuildLogList = ({ logs }: BuildLogListProps) => {
  return (
    <div className="space-y-4 lg:col-span-7">
      {logs.length === 0 && (
        <div className="rounded-[28px] border border-tsl-surface-border bg-tsl-surface-elevated p-10 text-center">
          <p className="font-display text-lg font-bold uppercase text-tsl-white">
            No build logs yet
          </p>
          <p className="mt-2 font-inter text-sm text-tsl-grey">
            Post your first milestone on the left to start your living build
            timeline.
          </p>
        </div>
      )}

      {logs.map((entry) => (
        <article
          key={entry.id}
          className="rounded-[28px] border border-tsl-surface-border bg-tsl-surface p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-tsl-blue/30 bg-tsl-blue/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-tsl-blue">
              {entry.type}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
              {entry.date}
            </span>
          </div>
          <h3 className="mt-4 font-display text-lg font-bold uppercase leading-tight tracking-tight text-tsl-white">
            {entry.title}
          </h3>
          <p className="mt-2 font-inter text-sm leading-relaxed text-tsl-white-soft">
            {entry.description}
          </p>
        </article>
      ))}
    </div>
  );
};

export default BuildLogList;
