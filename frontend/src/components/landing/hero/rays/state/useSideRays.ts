"use client";

import { useEffect, useRef, useState } from "react";
import { linkProgram } from "@/components/landing/hero/rays/gl/link-program";
import { clamp } from "@/components/landing/hero/rays/math/clamp";
import { wrapAngle } from "@/components/landing/hero/rays/math/wrap-angle";
import {
  AIM_STIFFNESS,
  AIM_THRESHOLD,
  FOCUS_CLAMP_SCALE,
  FOCUS_EASE,
  FOCUS_MIN_WIDTH,
  FOCUS_STRENGTH_SCALE,
  FOCUS_THRESHOLD,
  FOCUS_WIDTH_RATIO,
  MAX_DELTA_SECONDS,
  PIXEL_BUDGET,
  REDUCED_SPEED_SCALE,
  REVEAL_SECONDS,
} from "@/components/landing/hero/rays/model/tuning";
import type { Settings } from "@/components/landing/hero/rays/model/types";

const MIN_CANVAS_PX = 1;
const INITIAL_TIME_OFFSET = 100;
const REVEAL_COMPLETE = 1;
const REVEAL_START = 0;
const DAMPING_FACTOR = 2;
const SOURCE_SIDE_X = 0.42;
const SOURCE_FRONT_X = 0.1;
const SOURCE_SIDE_Y = 0.3;
const SOURCE_FRONT_Y = 0.62;
const SIDE_HEADING = 3.42;
const FRONT_HEADING = -2.48;
const CENTER_DIVISOR = 2;
const FULL_VIEWPORT = 1;

export function useSideRays(
  containerRef: React.RefObject<HTMLDivElement | null>,
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  settings: Settings
) {
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const wakeRef = useRef<(() => void) | null>(null);
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    const shader = gl ? linkProgram(gl) : null;
    if (!gl || !shader) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const vao = gl.createVertexArray();
    const size = { width: 1, height: 1 };
    const pointer = { x: 0, y: 0, inside: false };
    const aim = { value: 0, velocity: 0 };
    const focus = { angle: 0, strength: 0 };
    let time = Math.random() * INITIAL_TIME_OFFSET;
    let reveal =
      settingsRef.current.intro && !reduced && generation === 0
        ? REVEAL_START
        : REVEAL_COMPLETE;
    let raf = 0;
    let last = 0;
    let visible = true;
    let pageVisible = document.visibilityState !== "hidden";
    let lost = false;
    let resizePending = false;

    const applyResize = () => {
      const s = settingsRef.current;
      const rect = container.getBoundingClientRect();
      const cssWidth = Math.max(MIN_CANVAS_PX, rect.width);
      const cssHeight = Math.max(MIN_CANVAS_PX, rect.height);
      const ratio = Math.min(
        window.devicePixelRatio || FULL_VIEWPORT,
        s.maxRatio,
        Math.sqrt(PIXEL_BUDGET / (cssWidth * cssHeight))
      );
      const width = Math.max(MIN_CANVAS_PX, Math.round(cssWidth * ratio));
      const height = Math.max(MIN_CANVAS_PX, Math.round(cssHeight * ratio));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      size.width = cssWidth;
      size.height = cssHeight;
    };

    const resize = () => {
      resizePending = true;
      wake();
    };

    const wake = () => {
      if (raf || lost || !visible || !pageVisible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const pointerAngle = (s: Settings) => {
      let x = (pointer.x - size.width / CENTER_DIVISOR) / size.height;
      let y = (size.height / CENTER_DIVISOR - pointer.y) / size.height;
      if (s.frame.flipX) x = -x;
      if (s.frame.flipY) y = -y;

      const aspect = size.width / size.height;
      const sourceX = s.frame.side
        ? aspect * 0.5 + SOURCE_SIDE_X
        : aspect * 0.5 + SOURCE_FRONT_X;
      const sourceY = s.frame.side ? SOURCE_SIDE_Y : SOURCE_FRONT_Y;
      const heading = s.frame.side ? SIDE_HEADING : FRONT_HEADING;

      return wrapAngle(
        Math.atan2(y - sourceY, x - sourceX) - heading - s.tilt
      );
    };

    const frame = (now: number) => {
      raf = 0;
      if (resizePending) {
        resizePending = false;
        applyResize();
      }
      if (lost) return;

      const s = settingsRef.current;
      const dt = clamp((now - last) / 1000 || 0, 0, MAX_DELTA_SECONDS);
      last = Math.max(last, now);
      time += dt * s.speed * (reduced ? REDUCED_SPEED_SCALE : FULL_VIEWPORT);
      if (reveal < REVEAL_COMPLETE) {
        reveal = Math.min(REVEAL_COMPLETE, reveal + dt / REVEAL_SECONDS);
      }

      const tracking = s.followMouse && pointer.inside && !reduced;
      const pointed = tracking ? pointerAngle(s) : 0;
      const target = tracking
        ? clamp(pointed, -s.spread, s.spread) * s.mouseInfluence
        : 0;
      const focusTarget = tracking ? s.mouseInfluence : 0;
      const ease = 1 - Math.exp(-dt * FOCUS_EASE);

      if (tracking) {
        focus.angle +=
          (clamp(
            pointed - aim.value,
            -s.spread * FOCUS_CLAMP_SCALE,
            s.spread * FOCUS_CLAMP_SCALE
          ) -
            focus.angle) *
          ease;
      }
      focus.strength += (focusTarget - focus.strength) * ease;

      const stiffness = AIM_STIFFNESS;
      const damping = DAMPING_FACTOR * Math.sqrt(stiffness);
      aim.velocity +=
        ((target - aim.value) * stiffness - aim.velocity * damping) * dt;
      aim.value += aim.velocity * dt;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(shader.program);
      gl.bindVertexArray(vao);
      const u = shader.uniforms;

      gl.uniform2f(u.uResolution, canvas.width, canvas.height);
      gl.uniform1f(u.uTime, time);
      gl.uniform3f(u.uColorA, s.colorA[0], s.colorA[1], s.colorA[2]);
      gl.uniform3f(u.uColorB, s.colorB[0], s.colorB[1], s.colorB[2]);
      gl.uniform1f(u.uBlend, s.blend);
      gl.uniform1f(u.uIntensity, s.intensity);
      gl.uniform1f(u.uSpread, s.spread);
      gl.uniform1f(u.uDensity, s.density);
      gl.uniform1f(u.uSharpness, s.sharpness);
      gl.uniform1f(u.uFalloff, s.falloff);
      gl.uniform1f(u.uGlow, s.glow);
      gl.uniform1f(u.uSaturation, s.saturation);
      gl.uniform1f(u.uDust, s.dust);
      gl.uniform1f(u.uOpacity, s.opacity);
      gl.uniform1f(u.uReveal, 1 - Math.pow(1 - reveal, 3));
      gl.uniform1f(u.uLight, s.light ? 1 : 0);
      gl.uniform3f(u.uFrame, s.frame.flipX, s.frame.flipY, s.frame.side);
      gl.uniform1f(u.uAim, s.tilt + aim.value);
      gl.uniform3f(
        u.uFocus,
        focus.angle,
        Math.max(FOCUS_MIN_WIDTH, s.spread * FOCUS_WIDTH_RATIO),
        focus.strength * FOCUS_STRENGTH_SCALE
      );
      gl.uniform1f(u.uSway, reduced ? 0 : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      const settling =
        Math.abs(target - aim.value) > AIM_THRESHOLD ||
        Math.abs(aim.velocity) > AIM_THRESHOLD ||
        Math.abs(focusTarget - focus.strength) > FOCUS_THRESHOLD;
      const busy =
        (s.speed > 0 && !reduced) || reveal < REVEAL_COMPLETE || settling;

      if (busy && visible && pageVisible) raf = requestAnimationFrame(frame);
    };

    wakeRef.current = () => {
      resize();
      wake();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      wake();
    };

    const onLeave = () => {
      pointer.inside = false;
      wake();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") onLeave();
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onRestored = () => setGeneration((value) => value + 1);

    const onVisibility = () => {
      pageVisible = document.visibilityState !== "hidden";
      wake();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    document.addEventListener("visibilitychange", onVisibility);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      wake();
    });
    resizeObserver.observe(container);

    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      wake();
    });
    intersection.observe(container);

    resize();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);

      if (!gl.isContextLost()) {
        gl.deleteVertexArray(vao);
        gl.deleteProgram(shader.program);
      }
    };
  }, [canvasRef, containerRef, generation]);
}
