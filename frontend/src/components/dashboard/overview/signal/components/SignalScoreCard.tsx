"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CompletionCheck {
  label: string;
  done: boolean;
}

interface SignalScoreCardProps {
  completionPct: number;
  checks: readonly CompletionCheck[];
}

const PROGRESS_EASE = [0.16, 1, 0.3, 1] as const;
const PROGRESS_DURATION_SECONDS = 0.7;

// The score is derived from live workspace data, not stored on the builder, so
// it updates immediately as the user posts logs or submits a startup.
const SignalScoreCard = ({ completionPct, checks }: SignalScoreCardProps) => {
  return (
    <div className="rounded-[28px] border border-tsl-surface-border bg-tsl-surface p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-tsl-blue">
            <Flame className="h-3.5 w-3.5" />
            Builder signal score
          </p>
          <p className="mt-2 font-inter text-sm leading-relaxed text-tsl-grey">
            Complete your workspace to surface stronger peer matches.
          </p>
        </div>
        <span className="font-inter text-4xl font-semibold tracking-[-0.04em] text-tsl-white">
          {completionPct}%
        </span>
      </div>

      <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-tsl-surface-elevated">
        <motion.div
          className="h-full rounded-full bg-tsl-blue"
          initial={{ width: 0 }}
          animate={{ width: `${completionPct}%` }}
          transition={{
            duration: PROGRESS_DURATION_SECONDS,
            ease: PROGRESS_EASE,
          }}
        />
      </div>

      <ul className="mt-6 space-y-3">
        {checks.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-2.5 font-inter text-sm text-tsl-white-soft"
          >
            <CheckCircle2
              className={cn(
                "h-4 w-4 shrink-0",
                item.done ? "text-tsl-blue" : "text-tsl-grey/40"
              )}
            />
            <span className={item.done ? "font-medium" : "text-tsl-grey"}>
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SignalScoreCard;
