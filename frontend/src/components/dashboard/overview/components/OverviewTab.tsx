"use client";

import QuickActionsCard from "@/components/dashboard/overview/actions/components/QuickActionsCard";
import RecommendedPeersCard from "@/components/dashboard/overview/peers/components/RecommendedPeersCard";
import SignalScoreCard, {
  type CompletionCheck,
} from "@/components/dashboard/overview/signal/components/SignalScoreCard";
import type { DashboardTab } from "@/components/dashboard/tabs/model/dashboardTabs";
import type {
  BackendBuilder,
  BackendConnection,
} from "@/lib/api/builders";

interface OverviewTabProps {
  completionPct: number;
  completionChecks: readonly CompletionCheck[];
  matches: BackendBuilder[];
  connections: BackendConnection[];
  onSelectTab: (tab: DashboardTab) => void;
  onConnect: (username: string, name: string) => void;
}

// Overview stays a pure composition layer so each card can change its own
// spacing or animation without touching the data handlers owned by the page.
const OverviewTab = ({
  completionPct,
  completionChecks,
  matches,
  connections,
  onSelectTab,
  onConnect,
}: OverviewTabProps) => {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-5">
        <SignalScoreCard
          completionPct={completionPct}
          checks={completionChecks}
        />
        <QuickActionsCard onSelectTab={onSelectTab} />
      </div>

      <div className="lg:col-span-7">
        <RecommendedPeersCard
          matches={matches}
          connections={connections}
          onConnect={onConnect}
        />
      </div>
    </div>
  );
};

export default OverviewTab;
