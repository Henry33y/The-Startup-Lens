import type { CSSProperties } from "react";

export type Origin =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "right"
  | "left";

export interface Frame {
  flipX: number;
  flipY: number;
  side: number;
}

export interface Settings {
  colorA: number[];
  colorB: number[];
  blend: number;
  frame: Frame;
  speed: number;
  intensity: number;
  spread: number;
  density: number;
  sharpness: number;
  tilt: number;
  falloff: number;
  glow: number;
  saturation: number;
  dust: number;
  followMouse: boolean;
  mouseInfluence: number;
  intro: boolean;
  light: boolean;
  opacity: number;
  maxRatio: number;
}

export interface Program {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
}

export interface SideRaysProps {
  rayColor1?: string;
  rayColor2?: string;
  blend?: number;
  origin?: Origin;
  speed?: number;
  intensity?: number;
  spread?: number;
  density?: number;
  sharpness?: number;
  tilt?: number;
  falloff?: number;
  glow?: number;
  saturation?: number;
  dust?: number;
  followMouse?: boolean;
  mouseInfluence?: number;
  intro?: boolean;
  lightMode?: boolean;
  opacity?: number;
  maxDevicePixelRatio?: number;
  className?: string;
  style?: CSSProperties;
}
