import Reveal from "@/components/shared/motion/Reveal";

interface VentureSummaryProps {
  description: string;
  problem: string;
  solution: string;
}

export default function VentureSummary({
  description,
  problem,
  solution,
}: VentureSummaryProps) {
  return (
    <Reveal>
      <section className="border-t border-tsl-dark-grey/60 pt-12">
        <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
          <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
          What they are building
        </p>

        <p className="mt-6 max-w-3xl font-inter text-lg leading-relaxed text-tsl-white-soft/80">
          {description}
        </p>

        {(problem !== "" || solution !== "") && (
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {problem !== "" && (
              <div className="rounded-[24px] bg-tsl-surface-elevated p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
                  The friction
                </p>
                <p className="mt-4 font-inter text-base leading-relaxed text-tsl-white-soft/80">
                  {problem}
                </p>
              </div>
            )}

            {solution !== "" && (
              <div className="rounded-[24px] bg-tsl-surface-elevated p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-tsl-blue">
                  The build
                </p>
                <p className="mt-4 font-inter text-base leading-relaxed text-tsl-white-soft/80">
                  {solution}
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    </Reveal>
  );
}
