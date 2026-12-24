"use client";

import Reveal from "@/components/shared/motion/Reveal";

interface DashboardStatsProps {
  completionPct: number;
  logsCount: number;
  connectionsCount: number;
}

const DASHBOARD_STATS = [
  { key: "completion", label: "Profile signal" },
  { key: "logs", label: "Build logs" },
  { key: "connections", label: "Connections" },
] as const;

// Stats stay in the dark header so the page keeps the same hero plus content
// rhythm as the public builder and startup profiles.
const DashboardStats = ({
  completionPct,
  logsCount,
  connectionsCount,
}: DashboardStatsProps) => {
  const values = {
    completion: `${completionPct}%`,
    logs: String(logsCount),
    connections: String(connectionsCount),
  };

  return (
    <Reveal delay={0.06}>
      <dl className="grid grid-cols-3">
        {DASHBOARD_STATS.map((stat, index) => (
          <div
            key={stat.key}
            className={
              index === 0
                ? "py-7 pr-4"
                : "border-l border-tsl-dark-grey/60 px-4 py-7 sm:px-6"
            }
          >
            <dt className="text-[9px] uppercase tracking-[0.2em] text-tsl-grey">
              {stat.label}
            </dt>
            <dd className="mt-2 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-3xl">
              {values[stat.key]}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
};

export default DashboardStats;
