import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Builder, JourneyEntry } from "@/types";

interface BuildLogPanelProps {
  builder?: Builder;
  journeys?: JourneyEntry[];
}

export default function BuildLogPanel({
  builder,
  journeys = [],
}: BuildLogPanelProps) {
  if (!builder) {
    return (
      <div className="flex min-h-[420px] items-center justify-center rounded-3xl border border-white/10 bg-white/[0.02] p-8 text-center">
        <p className="font-inter text-sm text-tsl-grey">
          No builder profiles published yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="relative h-10 w-10 overflow-hidden rounded-full bg-tsl-surface">
          <Image unoptimized
            src={builder.avatarUrl}
            alt={builder.displayName}
            fill
            sizes="40px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-white/85">
            {builder.startupName} build log
          </p>
          <p className="flex items-center gap-1.5 text-[10px] text-white/35">
            <MapPin className="h-3 w-3" />
            {builder.city ? `${builder.city}, ` : ""}
            {builder.country}
          </p>
        </div>
      </div>

      {journeys.length > 0 ? (
        <div>
          {journeys.map((entry, index) => {
            const isLast = index === journeys.length - 1;

            return (
              <div
                key={entry.id}
                className="relative flex gap-4 pb-6 last:pb-0"
              >
                <div className="relative flex flex-col items-center">
                  <span
                    className={`relative z-10 mt-1 h-3 w-3 rounded-full border ${
                      isLast
                        ? "border-tsl-blue bg-tsl-blue"
                        : "border-white/20 bg-[#090909]"
                    }`}
                  />
                  {!isLast && (
                    <span className="absolute top-4 h-full w-px bg-white/10" />
                  )}
                </div>
                <div className="flex-1 pb-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
                      {entry.date}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isLast ? "text-tsl-blue" : "text-white/85"
                      }`}
                    >
                      {entry.title}
                    </span>
                  </div>
                  <p className="mt-1 font-inter text-xs text-tsl-grey">
                    {entry.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="font-inter text-sm text-tsl-grey">
          No build log entries published yet.
        </p>
      )}

      <Link
        href={`/builders/${builder.username}`}
        className="group inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-tsl-blue hover:text-tsl-white"
      >
        Follow this build
        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );
}
