"use client";

import { ArrowUpRight, Layers, Rocket, User } from "lucide-react";
import type { DashboardTab } from "@/components/dashboard/tabs/model/dashboardTabs";

interface QuickActionsCardProps {
  onSelectTab: (tab: DashboardTab) => void;
}

const QUICK_ACTIONS = [
  { id: "profile", label: "Edit builder profile", icon: User },
  { id: "startup", label: "Submit a startup", icon: Rocket },
  { id: "logs", label: "Post a build log", icon: Layers },
] as const;

// Actions switch the local tab state instead of navigating so the workspace
// keeps its loaded profile, peers, and logs without refetching on every click.
const QuickActionsCard = ({ onSelectTab }: QuickActionsCardProps) => {
  return (
    <div className="rounded-[28px] border border-tsl-surface-border bg-tsl-surface-elevated p-6 sm:p-8">
      <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-tsl-blue">
        <Rocket className="h-3.5 w-3.5" />
        Quick actions
      </p>
      <div className="mt-4 space-y-2">
        {QUICK_ACTIONS.map((action) => {
          const ActionIcon = action.icon;

          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onSelectTab(action.id)}
              className="flex w-full items-center justify-between gap-3 rounded-full border border-tsl-surface-border bg-tsl-surface px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.16em] text-tsl-white transition-colors hover:border-tsl-blue hover:text-tsl-blue"
            >
              <span className="flex items-center gap-2">
                <ActionIcon className="h-3.5 w-3.5" />
                {action.label}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActionsCard;
