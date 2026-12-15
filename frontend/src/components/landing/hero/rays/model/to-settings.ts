import { clamp } from "@/components/landing/hero/rays/math/clamp";
import { parseColor } from "@/components/landing/hero/rays/math/parse-color";
import { ORIGINS } from "@/components/landing/hero/rays/model/tuning";
import {
  GLOW_SCALE,
  INTENSITY_SCALE,
  MAX_DENSITY,
  MAX_DPR,
  MAX_FALLOFF,
  MAX_SPREAD,
  MAX_TILT_DEGREES,
  MIN_DENSITY,
  MIN_DPR,
  MIN_FALLOFF,
  MIN_SPREAD,
  SPEED_SCALE,
  SPREAD_SCALE,
} from "@/components/landing/hero/rays/model/tuning";
import type {
  Settings,
  SideRaysProps,
} from "@/components/landing/hero/rays/model/types";

export function toSettings({
  rayColor1 = "#00D4FF",
  rayColor2 = "#7C9CFF",
  blend = 0.6,
  origin = "top-right",
  speed = 1.4,
  intensity = 1,
  spread = 2.2,
  density = 5,
  sharpness = 0.5,
  tilt = 0,
  falloff = 1.6,
  glow = 0.8,
  saturation = 1,
  dust = 0,
  followMouse = true,
  mouseInfluence = 0.5,
  intro = true,
  lightMode = false,
  opacity = 1,
  maxDevicePixelRatio = 2,
}: SideRaysProps): Settings {
  return {
    colorA: parseColor(rayColor1),
    colorB: parseColor(rayColor2),
    blend: clamp(blend, 0, 1),
    frame: ORIGINS[origin] ?? ORIGINS["top-right"],
    speed: Math.max(0, speed) * SPEED_SCALE,
    intensity: Math.max(0, intensity) * INTENSITY_SCALE,
    spread: clamp(spread, MIN_SPREAD, MAX_SPREAD) * SPREAD_SCALE,
    density: clamp(density, MIN_DENSITY, MAX_DENSITY),
    sharpness: clamp(sharpness, 0, 1),
    tilt: (clamp(tilt, -MAX_TILT_DEGREES, MAX_TILT_DEGREES) * Math.PI) / 180,
    falloff: clamp(falloff, MIN_FALLOFF, MAX_FALLOFF),
    glow: Math.max(0, glow) * GLOW_SCALE,
    saturation: Math.max(0, saturation),
    dust: clamp(dust, 0, 1),
    followMouse,
    mouseInfluence: clamp(mouseInfluence, 0, 1),
    intro,
    light: lightMode,
    opacity: clamp(opacity, 0, 1),
    maxRatio: clamp(maxDevicePixelRatio, MIN_DPR, MAX_DPR),
  };
}
