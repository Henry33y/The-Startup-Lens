import MarqueeRow from "@/components/landing/proof/marquee/MarqueeRow";
import {
  FIRST_HUB_ROW,
  HUB_STATS,
  SECOND_HUB_ROW,
} from "@/components/landing/proof/data/city-hubs";

export default function HubProof() {
  return (
    <section className="lens-section-light relative border-y border-tsl-dark-grey py-16 sm:py-20">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-tsl-grey">
              <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
              Across the continent
            </div>
            <h2 className="mt-4 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-3xl">
              Built for the hubs shaping what&apos;s next.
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
        <div className="grid grid-cols-3 gap-4 border-t border-tsl-dark-grey/60 pt-8 sm:gap-8">
          {HUB_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-tsl-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-tsl-grey sm:text-[11px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
