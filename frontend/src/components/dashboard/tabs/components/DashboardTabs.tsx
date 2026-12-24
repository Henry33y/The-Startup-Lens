"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  DASHBOARD_TABS,
  type DashboardTab,
} from "@/components/dashboard/tabs/model/dashboardTabs";

interface DashboardTabsProps {
  activeTab: DashboardTab;
  logCount: number;
  onTabChange: (tab: DashboardTab) => void;
}

const ACTIVE_TAB_PILL_ID = "dashboard-active-tab";
const PILL_SPRING = { type: "spring", stiffness: 420, damping: 38 } as const;

// The shared layout id lets framer-motion slide one pill between tabs instead
// of crossfading two separate backgrounds, matching the directory filters.
const DashboardTabs = ({
  activeTab,
  logCount,
  onTabChange,
}: DashboardTabsProps) => {
  return (
    <div className="border-b border-tsl-dark-grey/60 pb-6">
      <nav
        aria-label="Dashboard sections"
        className="no-scrollbar -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0"
      >
        <div className="flex w-max items-center gap-2">
          {DASHBOARD_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            const label = tab.id === "logs" ? `${tab.label} (${logCount})` : tab.label;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-pressed={active}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors duration-200",
                  active
                    ? "font-bold text-white"
                    : "border border-tsl-surface-border bg-tsl-surface text-tsl-grey hover:border-tsl-blue hover:text-tsl-white"
                )}
              >
                {active && (
                  <motion.span
                    layoutId={ACTIVE_TAB_PILL_ID}
                    transition={PILL_SPRING}
                    className="absolute inset-0 rounded-full bg-tsl-blue"
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default DashboardTabs;
