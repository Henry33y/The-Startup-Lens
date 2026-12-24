import MarqueeRow from "@/components/landing/proof/marquee/MarqueeRow";
import {
  FIRST_HUB_ROW,
  HUB_STATS,
  SECOND_HUB_ROW,
} from "@/components/landing/proof/data/city-hubs";

export default function HubProof() {
  return (
    <section className="lens-section-light relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="lens-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
              Across the continent
            </div>
            <h2 className="mt-4 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-3xl">
              Built for the hubs shaping <span className="lens-serif lens-highlight">what&apos;s next.</span>
            </h2>
          </div>
          <p className="max-w-sm font-inter text-sm leading-relaxed text-tsl-grey">
            From Lagos to Nairobi, Accra to Cape Town, the Lens follows the work
            wherever it happens.
          </p>
        </div>
      </div>

      <div className="lens-fade-x mt-12 space-y-5 overflow-hidden">
        <MarqueeRow cities={FIRST_HUB_ROW} direction="left" />
        <MarqueeRow cities={SECOND_HUB_ROW} direction="right" />
      </div>

      <div className="mx-auto mt-14 w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {HUB_STATS.map((stat) => (
            <div key={stat.label} className="rounded-[1.5rem] border border-tsl-surface-border bg-white/70 px-4 py-5 sm:px-6">
              <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-tsl-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] tracking-[0.01em] text-tsl-grey sm:text-[11px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
