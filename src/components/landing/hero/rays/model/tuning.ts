import type { Frame, Origin } from "@/components/landing/hero/rays/model/types";

export const PIXEL_BUDGET = 2.4e6;
export const SPEED_SCALE = 0.4;
export const INTENSITY_SCALE = 0.75;
export const SPREAD_SCALE = 0.225;
export const GLOW_SCALE = 1.2;
export const MIN_SPREAD = 0.1;
export const MAX_SPREAD = 8;
export const MIN_DENSITY = 1;
export const MAX_DENSITY = 40;
export const MIN_FALLOFF = 0.2;
export const MAX_FALLOFF = 6;
export const MIN_DPR = 0.5;
export const MAX_DPR = 3;
export const MAX_TILT_DEGREES = 180;
export const MAX_DELTA_SECONDS = 0.05;
export const AIM_STIFFNESS = 18;
export const FOCUS_EASE = 6;
export const REVEAL_SECONDS = 1.6;
export const FOCUS_MIN_WIDTH = 0.06;
export const FOCUS_WIDTH_RATIO = 0.25;
export const FOCUS_STRENGTH_SCALE = 1.4;
export const FOCUS_CLAMP_SCALE = 1.5;
export const AIM_THRESHOLD = 1e-4;
export const FOCUS_THRESHOLD = 1e-3;
export const REDUCED_SPEED_SCALE = 0.3;

export const ORIGINS: Record<Origin, Frame> = {
  "top-right": { flipX: 0, flipY: 0, side: 0 },
  "top-left": { flipX: 1, flipY: 0, side: 0 },
  "bottom-right": { flipX: 0, flipY: 1, side: 0 },
  "bottom-left": { flipX: 1, flipY: 1, side: 0 },
  right: { flipX: 0, flipY: 0, side: 1 },
  left: { flipX: 1, flipY: 0, side: 1 },
};
