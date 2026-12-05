import { BookOpen, Compass, ListChecks, Mic, Rocket, Users } from "lucide-react";

export type InsideFeatureVisual =
  | "story"
  | "log"
  | "drop"
  | "index"
  | "builders"
  | "discovery";

export interface InsideFeature {
  id: string;
  label: string;
  title: string;
  description: string;
  accent: string;
  icon: typeof BookOpen;
  visual: InsideFeatureVisual;
}

export const INSIDE_FEATURES: InsideFeature[] = [
  {
    id: "stories",
    label: "Editorial",
    title: "The story behind the build.",
    description:
      "Long-form reporting on the decisions, pivots, and people moving the ecosystem forward.",
    accent: "#C084FC",
    icon: BookOpen,
    visual: "story",
  },
  {
    id: "build-logs",
    label: "Build logs",
    title: "Progress, documented in public.",
    description:
      "Milestones, misses, and the unglamorous middle, in the founder's own words.",
    accent: "#34D399",
    icon: ListChecks,
    visual: "log",
  },
  {
    id: "founder-drops",
    label: "Founder drops",
    title: "Raw audio from the desk.",
    description:
      "Short, unfiltered dispatches recorded by founders while the work is still messy.",
    accent: "#FB923C",
    icon: Mic,
    visual: "drop",
  },
  {
    id: "startup-index",
    label: "Startup index",
    title: "Every venture, mapped.",
    description:
      "A living index of early-stage companies across sector, stage, and city.",
    accent: "#38BDF8",
    icon: Rocket,
    visual: "index",
  },
  {
    id: "builder-directory",
    label: "Builder directory",
    title: "Find the people behind the product.",
    description:
      "The operators, engineers, and founders whose work rarely makes the headline.",
    accent: "#FACC15",
    icon: Users,
    visual: "builders",
  },
  {
    id: "discovery",
    label: "Discovery",
    title: "Follow curiosity across the continent.",
    description:
      "Search by city, sector, or stage, then follow the builders worth watching.",
    accent: "#00D4FF",
    icon: Compass,
    visual: "discovery",
  },
];
