import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/shared/motion/Reveal";
import SectionIntro from "@/components/landing/shared/SectionIntro";
import HighlightText from "@/components/shared/highlight/HighlightText";
import type { ProcessStep } from "@/components/landing/process/data/process-steps";
import type { Builder, JourneyEntry } from "@/types";

const STEP_INDEX_DIGITS = 2;

interface ProcessSectionProps {
  builder?: Builder;
  journeys?: JourneyEntry[];
}

function toProcessSteps(journeys: JourneyEntry[]): ProcessStep[] {
  return journeys.slice(0, 5).map((entry) => ({
    month: entry.date,
    title: entry.title,
    note: entry.description,
  }));
}

export default function ProcessSection({
  builder,
  journeys = [],
}: ProcessSectionProps) {
  const steps = toProcessSteps(journeys);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            eyebrow="The process"
            title={
              <>
                Before the success story.
                <br />
                <HighlightText>
                  Follow the process, not just the outcome.
                </HighlightText>
              </>
            }
            description={
              builder
                ? `Follow ${builder.displayName}'s documented milestones as the build happens.`
                : "Follow the checkpoints builders document in public so every outcome has context."
            }
          />

          <Link
            href={builder ? `/builders/${builder.username}` : "/builders"}
            className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-tsl-grey transition-colors hover:text-tsl-white"
          >
            View builder journey
            <ArrowUpRight className="h-4 w-4 text-tsl-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {steps.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="font-inter text-sm text-tsl-grey">
              No build milestones published yet.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <Reveal key={`${step.month}-${step.title}`} delay={index * 0.06}>
                <div className="relative">
                  <span className="block h-px w-full bg-white/15" />
                  <span
                    className={`mt-4 block text-[9px] uppercase tracking-[0.2em] ${
                      index === steps.length - 1
                        ? "text-tsl-blue"
                        : "text-tsl-grey/60"
                    }`}
                  >
                    {String(index + 1).padStart(STEP_INDEX_DIGITS, "0")} ·{" "}
                    {step.month}
                  </span>
                  <p
                    className={`mt-2 font-inter text-sm font-medium ${
                      index === steps.length - 1
                        ? "text-tsl-blue"
                        : "text-tsl-white"
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="mt-1 font-inter text-xs leading-relaxed text-tsl-grey">
                    {step.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
