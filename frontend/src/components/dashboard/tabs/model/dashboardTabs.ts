import { Flame, Layers, Rocket, User, type LucideIcon } from "lucide-react";

export type DashboardTab = "overview" | "profile" | "startup" | "logs";

export interface DashboardTabConfig {
  id: DashboardTab;
  label: string;
  icon: LucideIcon;
}

// Order is intentional: overview first so builders see matches immediately,
// then the forms in the same order the completion checklist asks them to fill.
export const DASHBOARD_TABS: readonly DashboardTabConfig[] = [
  { id: "overview", label: "Overview & Peers", icon: Flame },
  { id: "profile", label: "My Profile", icon: User },
  { id: "startup", label: "My Startup", icon: Rocket },
  { id: "logs", label: "Build Logs", icon: Layers },
];
