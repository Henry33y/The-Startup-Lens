interface StageTone {
  chip: string;
  dot: string;
}

const STAGE_TONES: Record<string, StageTone> = {
  "just getting started": {
    chip: "bg-amber-400/15 text-amber-300",
    dot: "bg-amber-400",
  },
  "testing with real people": {
    chip: "bg-sky-400/15 text-sky-300",
    dot: "bg-sky-400",
  },
  "live & open to everyone": {
    chip: "bg-emerald-400/15 text-emerald-300",
    dot: "bg-emerald-400",
  },
  idea: {
    chip: "bg-white/[0.08] text-tsl-white-soft",
    dot: "bg-tsl-grey",
  },
  mvp: {
    chip: "bg-sky-400/15 text-sky-300",
    dot: "bg-sky-400",
  },
  launched: {
    chip: "bg-emerald-400/15 text-emerald-300",
    dot: "bg-emerald-400",
  },
};

const DEFAULT_TONE = STAGE_TONES.idea;

// Startup records use the short stages (Idea, MVP, Launched) while legacy
// journey labels are also mapped. One lookup keeps every card and header in
// sync instead of duplicating a switch in each component.
export function getStageTone(stage: string): StageTone {
  return STAGE_TONES[stage.toLowerCase()] ?? DEFAULT_TONE;
}
