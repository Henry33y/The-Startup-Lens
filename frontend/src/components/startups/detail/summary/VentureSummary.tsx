import Reveal from "@/components/shared/motion/Reveal";

interface VentureSummaryProps {
  description: string;
  problem: string;
  solution: string;
  websiteUrl?: string;
  sourceUrl?: string;
}

export default function VentureSummary({
  description,
  problem,
  solution,
  websiteUrl,
  sourceUrl,
}: VentureSummaryProps) {
  return (
    <Reveal>
      <section className="border-t border-tsl-dark-grey/60 pt-12">
        <p className="flex items-center gap-3 text-[10px] tracking-[0.01em] text-tsl-grey">
          What they are building
        </p>

        <p className="mt-6 max-w-3xl font-inter text-lg leading-relaxed text-tsl-white-soft/80">
          {description}
        </p>

        {(websiteUrl || sourceUrl) && (
          <p className="mt-5 flex flex-wrap gap-4 text-sm">
            {websiteUrl ? (
              <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-tsl-blue underline underline-offset-4 hover:no-underline">
                Visit website
              </a>
            ) : null}
            {sourceUrl ? (
              <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-tsl-blue underline underline-offset-4 hover:no-underline">
                Source
              </a>
            ) : null}
            <span className="text-tsl-grey">Featured here from public sources — claim or correct this listing via Contact.</span>
          </p>
        )}

        {(problem !== "" || solution !== "") && (
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {problem !== "" && (
              <div className="rounded-[24px] bg-tsl-surface-elevated p-6 sm:p-8">
                <p className="text-[10px] tracking-[0.01em] text-tsl-grey">
                  The friction
                </p>
                <p className="mt-4 font-inter text-base leading-relaxed text-tsl-white-soft/80">
                  {problem}
                </p>
              </div>
            )}

            {solution !== "" && (
              <div className="rounded-[24px] bg-tsl-surface-elevated p-6 sm:p-8">
                <p className="text-[10px] tracking-[0.01em] text-tsl-blue">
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
