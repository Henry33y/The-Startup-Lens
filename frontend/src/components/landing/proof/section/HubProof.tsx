import MarqueeRow from "@/components/landing/proof/marquee/MarqueeRow";
import type { CityHub } from "@/components/landing/proof/data/city-hubs";
import type { Builder } from "@/types";
import type { PublicStartup } from "@/lib/api/public";
import { getCountryCode } from "@/data/startupTaxonomy";

interface HubProofProps {
  builders: Builder[];
  startups: PublicStartup[];
}

function buildCityHubs(
  builders: Builder[],
  startups: PublicStartup[]
): CityHub[] {
  const hubs = new Map<string, { city: string; country: string; count: number }>();

  for (const record of [...builders, ...startups]) {
    if (!record.city) continue;
    const key = `${record.city}|${record.country}`;
    const existing = hubs.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      hubs.set(key, {
        city: record.city,
        country: record.country,
        count: 1,
      });
    }
  }

  return Array.from(hubs.values())
    .sort(
      (a, b) =>
        b.count - a.count ||
        a.city.localeCompare(b.city) ||
        a.country.localeCompare(b.country)
    )
    .map((hub) => ({
      name: hub.city,
      code: getCountryCode(hub.country),
    }));
}

export default function HubProof({ builders, startups }: HubProofProps) {
  const hubs = buildCityHubs(builders, startups);
  const midpoint = Math.ceil(hubs.length / 2);
  const firstRow = hubs.slice(0, midpoint);
  const secondRow = hubs.slice(midpoint);
  const stats = [
    { value: String(builders.length), label: "builders on the radar" },
    { value: String(startups.length), label: "startups mapped" },
    { value: String(hubs.length), label: "hubs across Africa" },
  ];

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

      {hubs.length > 0 && (
        <div className="lens-fade-x mt-12 space-y-5 overflow-hidden">
          <MarqueeRow cities={firstRow} direction="left" />
          {secondRow.length > 0 && (
            <MarqueeRow cities={secondRow} direction="right" />
          )}
        </div>
      )}

      <div className="mx-auto mt-14 w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-3 gap-4 border-t border-tsl-dark-grey/60 pt-8 sm:gap-8">
          {stats.map((stat) => (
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
