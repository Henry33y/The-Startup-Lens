"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const INTRO_DISTANCE = 22;
const INTRO_DURATION_SECONDS = 0.85;
const EYEBROW_DELAY = 0;
const TITLE_DELAY = 0.08;
const DESCRIPTION_DELAY = 0.16;
const VIEWPORT_MARGIN = "-70px";

interface SectionIntroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  surface?: "dark" | "light";
  className?: string;
}

export default function SectionIntro({
  eyebrow,
  title,
  description,
  align = "left",
  surface = "dark",
  className,
}: SectionIntroProps) {
  const isCentered = align === "center";
  const isLight = surface === "light";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      <motion.div
        className={cn(
          "flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em]",
          isLight ? "text-tsl-black/50" : "text-tsl-grey",
          isCentered && "justify-center"
        )}
        initial={{ opacity: 0, y: INTRO_DISTANCE }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: VIEWPORT_MARGIN }}
        transition={{
          duration: INTRO_DURATION_SECONDS,
          delay: EYEBROW_DELAY,
          ease: [0.16, 1, 0.3, 1] as const,
        }}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
        <span>{eyebrow}</span>
      </motion.div>

      <motion.h2
        className={cn(
          "mt-5 font-inter text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[3.75rem]",
          isLight ? "text-tsl-black" : "text-tsl-white"
        )}
        initial={{ opacity: 0, y: INTRO_DISTANCE }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: VIEWPORT_MARGIN }}
        transition={{
          duration: INTRO_DURATION_SECONDS,
          delay: TITLE_DELAY,
          ease: [0.16, 1, 0.3, 1] as const,
        }}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          className={cn(
            "mt-5 max-w-2xl font-inter text-base leading-relaxed sm:text-lg",
            isLight ? "text-tsl-black/65" : "text-tsl-white-soft/75",
            isCentered && "mx-auto"
          )}
          initial={{ opacity: 0, y: INTRO_DISTANCE }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: VIEWPORT_MARGIN }}
          transition={{
            duration: INTRO_DURATION_SECONDS,
            delay: DESCRIPTION_DELAY,
            ease: [0.16, 1, 0.3, 1] as const,
          }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
