import { BookOpen, ListChecks, Mic } from "lucide-react";

export const LENS_VIEWS = [
  {
    id: "story",
    label: "The story",
    kicker: "Long-form editorial",
    description:
      "Context that goes past the press release. The numbers, the decisions, and the messy middle behind the build.",
    icon: BookOpen,
  },
  {
    id: "log",
    label: "The build log",
    kicker: "Progress, in public",
    description:
      "The unglamorous part. Milestones, setbacks, and the small wins that never make the funding announcement.",
    icon: ListChecks,
  },
  {
    id: "drop",
    label: "The drop",
    kicker: "Raw founder audio",
    description:
      "The voice behind the founder. Unedited audio from the desk, the demo day, and the days it almost fell apart.",
    icon: Mic,
  },
] as const;

export type LensViewId = (typeof LENS_VIEWS)[number]["id"];

export const DEFAULT_LENS_VIEW: LensViewId = "story";
