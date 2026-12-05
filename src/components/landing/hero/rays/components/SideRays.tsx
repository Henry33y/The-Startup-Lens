"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { toSettings } from "@/components/landing/hero/rays/model/to-settings";
import { useSideRays } from "@/components/landing/hero/rays/state/useSideRays";
import type { SideRaysProps } from "@/components/landing/hero/rays/model/types";

export default function SideRays({
  className,
  style,
  ...props
}: SideRaysProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useSideRays(containerRef, canvasRef, toSettings(props));

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none relative h-full w-full overflow-hidden",
        className
      )}
      style={style}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
        aria-hidden="true"
      />
    </div>
  );
}
