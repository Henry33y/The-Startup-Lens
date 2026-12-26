import MarqueeRow from "@/components/landing/proof/marquee/MarqueeRow";
import type { CityHub } from "@/components/landing/proof/data/city-hubs";
import type { Builder } from "@/types";
import type { PublicStartup } from "@/lib/api/public";
import { getCountryCode } from "@/data/startupTaxonomy";
import { resolveContent, SECTION_DEFAULTS } from "@/lib/content/siteContent";

interface HubProofProps {
  builders: Builder[];
  startups: PublicStartup[];
  content?: Record<string, unknown>;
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

export default function HubProof({ builders, startups, content: remote }: HubProofProps) {
  const content = resolveContent(SECTION_DEFAULTS["home.proof"], remote);
  if (!content.visible) return null;
  const hubs = buildCityHubs(builders, startups);
  const midpoint = Math.ceil(hubs.length / 2);
  const firstRow = hubs.slice(0, midpoint);
  const secondRow = hubs.slice(midpoint);
  const stats = [
    { value: String(builders.length), label: "builders on the radar" },
    { value: String(startups.length), label: "startups mapped" },
    { value: String(hubs.length), label: "cities on the record" },
  ].filter((stat) => Number(stat.value) > 0);

  return (
    <section className="lens-section-light relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="lens-eyebrow">
              {content.eyebrow}
            </div>
            <h2 className="mt-4 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-3xl">
              {content.headlineLead} <span className="lens-serif">{content.headlineHighlight}</span>
            </h2>
          </div>
          <p className="max-w-sm font-inter text-sm leading-relaxed text-tsl-grey">
            {content.description}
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

      {stats.length > 0 ? (
      <div className="mx-auto mt-14 w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {stats.map((stat) => (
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
      ) : null}
    </section>
  );
}
