export interface HeroMessage {
  id: string;
  lead: string;
  muted: string;
}

export const HERO_MESSAGES: HeroMessage[] = [
  {
    id: "headlines",
    lead: "See what's being built",
    muted: "before the headlines.",
  },
  {
    id: "founders",
    lead: "Meet the founders",
    muted: "behind the build.",
  },
  {
    id: "motion",
    lead: "Follow the work",
    muted: "while it happens.",
  },
  {
    id: "signal",
    lead: "Catch the signal",
    muted: "before it lands.",
  },
];

export const MESSAGE_INTERVAL_MS = 5200;
export const MESSAGE_TRANSITION_SECONDS = 0.9;
export const MUTED_LINE_DELAY_SECONDS = 0.08;
