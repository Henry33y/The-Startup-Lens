import DiscoveryCard from "@/components/discovery/cards/components/DiscoveryCard";
import type { DiscoveryEntry } from "@/components/discovery/cards/model/discoveryEntries";
import {
  PRIORITY_CARD_LIMIT,
  RESULT_GRID,
} from "@/components/discovery/index/results/model/resultLayout";

interface ResultGroupProps {
  label: string;
  entries: DiscoveryEntry[];
}

export default function ResultGroup({ label, entries }: ResultGroupProps) {
  if (entries.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between border-b border-tsl-dark-grey/60 pb-4">
        <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-tsl-white">
          <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
          {label}
        </h3>
        <span className="text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
          {entries.length}
        </span>
      </div>

      <div className={`mt-6 ${RESULT_GRID}`}>
        {entries.map((entry, index) => (
          <DiscoveryCard
            key={`${entry.kind}-${entry.id}`}
            entry={entry}
            index={index}
            priority={index < PRIORITY_CARD_LIMIT}
          />
        ))}
      </div>
    </div>
  );
}
