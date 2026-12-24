"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  animate,
  motion,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import SectionIntro from "@/components/landing/shared/SectionIntro";
import { useLensTicks } from "@/components/landing/continent/audio/useLensTicks";
import {
  getHubStepDegrees,
  type LensHub,
} from "@/components/landing/continent/data/lens-hubs";

const VIEWBOX_SIZE = 1000;
const CENTER = VIEWBOX_SIZE / 2;
const OUTER_RADIUS = 486;
const LABEL_RADIUS = 372;
const ARC_RADIUS = 470;
const MAJOR_TICK_INTERVAL = 10;
const PARALLAX_LIMIT_PX = 10;
const PARALLAX_DIVISOR = 60;
const SPRING_CONFIG = { stiffness: 70, damping: 20, mass: 0.6 } as const;
const ARC_CIRCUMFERENCE = 2 * Math.PI * ARC_RADIUS;
const FRICTION_PER_FRAME = 0.94;
const MIN_FRAME_MS = 16;
const MAX_FRAME_MS = 32;
const INERTIA_STOP_VELOCITY = 0.002;
const SNAP_DURATION_SECONDS = 0.45;
const SNAP_EASE = [0.16, 1, 0.3, 1] as const;

const TICK_MARKS = Array.from({ length: 120 }, (_, index) => {
  const isMajor = index % MAJOR_TICK_INTERVAL === 0;
  return (
    <line
      key={index}
      x1={CENTER}
      y1={CENTER - OUTER_RADIUS}
      x2={CENTER}
      y2={CENTER - OUTER_RADIUS + (isMajor ? 34 : 16)}
      transform={`rotate(${(index * 360) / 120} ${CENTER} ${CENTER})`}
      className={isMajor ? "stroke-white/25" : "stroke-white/[0.08]"}
      strokeWidth={isMajor ? 1.6 : 1}
    />
  );
});

function ContinentLensDial({ hubs }: { hubs: LensHub[] }) {
  const router = useRouter();
  const hubStepDegrees = getHubStepDegrees(hubs.length);
  const arcLength = (2 * Math.PI * ARC_RADIUS) / hubs.length;
  const lensRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const lastAngleRef = useRef(0);
  const lastTimeRef = useRef(0);
  const inertiaFrameRef = useRef<number | null>(null);
  const snapRef = useRef<{ stop: () => void } | null>(null);
  const lastTickedIndexRef = useRef(0);
  const { enabled: soundEnabled, unlock, playTick, toggle } = useLensTicks();

  const shiftX = useSpring(0, SPRING_CONFIG);
  const shiftY = useSpring(0, SPRING_CONFIG);

  const activeIndex =
    ((Math.round(-rotation / hubStepDegrees) % hubs.length) +
      hubs.length) %
    hubs.length;
  const activeHub = hubs[activeIndex];

  const cancelMotion = () => {
    if (inertiaFrameRef.current !== null) {
      cancelAnimationFrame(inertiaFrameRef.current);
      inertiaFrameRef.current = null;
    }
    snapRef.current?.stop();
    snapRef.current = null;
  };

  const setRotationValue = (value: number) => {
    rotationRef.current = value;
    setRotation(value);
  };

  // A dial that lands between two hubs feels unfinished, so every release
  // eases the nearest hub label to the top marker.
  const settleToNearestHub = () => {
    const target =
      Math.round(rotationRef.current / hubStepDegrees) *
      hubStepDegrees;

    snapRef.current?.stop();
    snapRef.current = animate(rotationRef.current, target, {
      duration: SNAP_DURATION_SECONDS,
      ease: SNAP_EASE,
      onUpdate: setRotationValue,
    });
  };

  useEffect(() => {
    return () => cancelMotion();
  }, []);

  useEffect(() => {
    if (lastTickedIndexRef.current === activeIndex) return;
    lastTickedIndexRef.current = activeIndex;
    playTick();
  }, [activeIndex, playTick]);

  useEffect(() => {
    // Parallax is separate from spinning: it only nudges the whole instrument
    // toward the pointer so the section feels physical, even before a drag.
    const handlePointerMove = (event: PointerEvent) => {
      const node = lensRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const isOffscreen = rect.bottom < 0 || rect.top > window.innerHeight;
      if (isOffscreen) return;

      const deltaX = event.clientX - (rect.left + rect.width / 2);
      const deltaY = event.clientY - (rect.top + rect.height / 2);

      if (reduceMotion) return;

      shiftX.set(
        Math.max(
          -PARALLAX_LIMIT_PX,
          Math.min(PARALLAX_LIMIT_PX, deltaX / PARALLAX_DIVISOR)
        )
      );
      shiftY.set(
        Math.max(
          -PARALLAX_LIMIT_PX,
          Math.min(PARALLAX_LIMIT_PX, deltaY / PARALLAX_DIVISOR)
        )
      );
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [reduceMotion, shiftX, shiftY]);

  const angleFromPointer = (clientX: number, clientY: number) => {
    const node = lensRef.current;
    if (!node) return 0;
    const rect = node.getBoundingClientRect();
    const deltaX = clientX - (rect.left + rect.width / 2);
    const deltaY = clientY - (rect.top + rect.height / 2);
    return (Math.atan2(deltaX, -deltaY) * 180) / Math.PI;
  };

  const startInertia = () => {
    let lastFrame = performance.now();

    const step = (now: number) => {
      const deltaMs = Math.min(
        Math.max(now - lastFrame, MIN_FRAME_MS),
        MAX_FRAME_MS
      );
      lastFrame = now;
      velocityRef.current *= Math.pow(
        FRICTION_PER_FRAME,
        deltaMs / MIN_FRAME_MS
      );

      if (Math.abs(velocityRef.current) < INERTIA_STOP_VELOCITY) {
        inertiaFrameRef.current = null;
        settleToNearestHub();
        return;
      }

      setRotationValue(
        rotationRef.current + velocityRef.current * deltaMs
      );
      inertiaFrameRef.current = requestAnimationFrame(step);
    };

    inertiaFrameRef.current = requestAnimationFrame(step);
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if ((event.target as HTMLElement).closest("button")) return;
    unlock();
    cancelMotion();
    setIsDragging(true);
    lensRef.current?.setPointerCapture(event.pointerId);
    lastAngleRef.current = angleFromPointer(event.clientX, event.clientY);
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDragging) return;

    const angle = angleFromPointer(event.clientX, event.clientY);
    let delta = angle - lastAngleRef.current;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    const now = performance.now();
    const deltaMs = Math.max(now - lastTimeRef.current, MIN_FRAME_MS);
    velocityRef.current = delta / deltaMs;
    lastAngleRef.current = angle;
    lastTimeRef.current = now;

    setRotationValue(rotationRef.current + delta);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    lensRef.current?.releasePointerCapture(event.pointerId);

    if (reduceMotion) {
      settleToNearestHub();
      return;
    }

    startInertia();
  };

  const rotateByStep = (steps: number) => {
    cancelMotion();
    const target =
      Math.round(rotationRef.current / hubStepDegrees) *
        hubStepDegrees +
      steps * hubStepDegrees;

    snapRef.current = animate(rotationRef.current, target, {
      duration: SNAP_DURATION_SECONDS,
      ease: SNAP_EASE,
      onUpdate: setRotationValue,
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    unlock();

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      rotateByStep(-1);
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      rotateByStep(1);
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      router.push(`/discover?hub=${activeHub.slug}`);
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      cancelMotion();
      snapRef.current = animate(rotationRef.current, 0, {
        duration: SNAP_DURATION_SECONDS,
        ease: SNAP_EASE,
        onUpdate: setRotationValue,
      });
    }
  };

  return (
    <section className="relative overflow-hidden border-y border-tsl-dark-grey/60 bg-lens-navy py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionIntro
          eyebrow="Scan the continent"
          title={
            <>
              {hubs.length} {hubs.length === 1 ? "hub." : "hubs."}
              <br />
              <span className="text-tsl-grey">One lens.</span>
            </>
          }
          description="Spin the dial or drag the rim, then step into the hub that matches your curiosity."
        />

        <button
          type="button"
          onClick={toggle}
          aria-pressed={soundEnabled}
          className="mt-7 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white/70"
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-tsl-blue" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
          {soundEnabled ? "Tick sound on" : "Tick sound off"}
        </button>
      </div>

      <div className="relative mt-14 flex justify-center sm:mt-20">
        <motion.div
          ref={lensRef}
          tabIndex={0}
          role="group"
          aria-label={`Hub lens. ${activeHub.city}, ${activeHub.builders} builders. Drag to spin, use arrow keys to scan hubs, and press Enter to open discovery.`}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          style={{ x: shiftX, y: shiftY }}
          className={`h-[min(92vw,820px)] w-[min(92vw,820px)] touch-pan-y select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue/60 ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <svg
            viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
            className="h-full w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <g
              style={{
                transform: `rotate(${rotation}deg)`,
                transformOrigin: `${CENTER}px ${CENTER}px`,
                transformBox: "view-box",
              }}
            >
              {TICK_MARKS}
            </g>

            <circle
              cx={CENTER}
              cy={CENTER}
              r={OUTER_RADIUS}
              className="stroke-white/[0.09]"
              strokeWidth={1.5}
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={ARC_RADIUS - 18}
              className="stroke-white/[0.05]"
              strokeWidth={1}
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={330}
              className="stroke-white/[0.07]"
              strokeWidth={1}
              strokeDasharray="2 9"
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={182}
              className="stroke-white/[0.08]"
              strokeWidth={1}
            />

            <g>
              {Array.from({ length: 6 }, (_, index) => (
                <line
                  key={index}
                  x1={CENTER}
                  y1={CENTER - 182}
                  x2={CENTER}
                  y2={CENTER - 330}
                  transform={`rotate(${index * 60 + rotation} ${CENTER} ${CENTER})`}
                  className="stroke-white/[0.06]"
                  strokeWidth={1}
                />
              ))}
            </g>

            <circle
              cx={CENTER}
              cy={CENTER}
              r={ARC_RADIUS}
              strokeWidth={3}
              className="stroke-tsl-blue/80"
              strokeDasharray={`${arcLength} ${ARC_CIRCUMFERENCE - arcLength}`}
              transform={`rotate(${activeIndex * hubStepDegrees + rotation - 90 - hubStepDegrees / 2} ${CENTER} ${CENTER})`}
            />

            {hubs.map((hub, index) => {
              const baseAngle = index * hubStepDegrees;
              const worldAngle = baseAngle + rotation;
              const radians = (worldAngle * Math.PI) / 180;
              const x = CENTER + LABEL_RADIUS * Math.sin(radians);
              const y = CENTER - LABEL_RADIUS * Math.cos(radians);
              const pipX = CENTER + ARC_RADIUS * Math.sin(radians);
              const pipY = CENTER - ARC_RADIUS * Math.cos(radians);
              const isActive = index === activeIndex;

              return (
                <g key={hub.city}>
                  <circle
                    cx={pipX}
                    cy={pipY}
                    r={isActive ? 5 : 2.5}
                    className={isActive ? "fill-tsl-blue" : "fill-white/20"}
                  />
                  <text
                    x={x}
                    y={y}
                    textAnchor="middle"
                    fontSize={16}
                    letterSpacing={2}
                    className={`transition-colors duration-300 ${
                      isActive ? "fill-tsl-blue" : "fill-white/30"
                    }`}
                  >
                    {hub.city.toUpperCase()}
                  </text>
                  <text
                    x={x}
                    y={y + 20}
                    textAnchor="middle"
                    fontSize={10}
                    letterSpacing={1.5}
                    className={
                      isActive ? "fill-tsl-blue/70" : "fill-white/[0.18]"
                    }
                  >
                    {hub.country} · {hub.builders}
                  </text>
                </g>
              );
            })}

            <path
              d={`M${CENTER} ${CENTER - OUTER_RADIUS - 26} l-10 18 h20 z`}
              className="fill-tsl-blue"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[9px] uppercase tracking-[0.24em] text-white/25">
              Scanning
            </span>
            <p className="mt-2 font-display text-4xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-5xl">
              {activeHub.city}
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
              {activeHub.country} · {activeHub.builders} builders
            </p>
            <button
              type="button"
              onClick={() =>
                router.push(`/discover?hub=${activeHub.slug}`)
              }
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-tsl-blue/60 hover:text-tsl-blue"
            >
              Open {activeHub.city}
              <ArrowUpRight className="h-3 w-3" />
            </button>
            <p className="mt-4 text-[9px] uppercase tracking-[0.18em] text-white/25">
              Drag to spin · ← → scan
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface ContinentLensSectionProps {
  hubs?: LensHub[];
}

export default function ContinentLensSection({
  hubs = [],
}: ContinentLensSectionProps) {
  if (hubs.length === 0) {
    return (
      <section className="relative overflow-hidden border-y border-tsl-dark-grey/60 bg-lens-navy py-24 sm:py-32">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <SectionIntro
            eyebrow="Scan the continent"
            title={
              <>
                Every hub.
                <br />
                <span className="text-tsl-grey">One lens.</span>
              </>
            }
            description="Cities appear on the dial as builders and startups join the index."
          />
          <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="font-inter text-sm text-tsl-grey">
              No hub activity published yet.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return <ContinentLensDial hubs={hubs} />;
}
