import { STARTUP_CATEGORIES, getCountryFlag } from "@/data/startupTaxonomy";
import type { Builder, Category } from "@/types";
import type { PublicStartup } from "@/lib/api/public";

export interface SectorSummary {
  name: Category;
  ventures: number;
}

export interface CountrySummary {
  name: string;
  flag: string;
  ventures: number;
  builders: number;
  total: number;
}

export function buildSectorSummaries(
  startups: PublicStartup[]
): SectorSummary[] {
  return STARTUP_CATEGORIES.map((sector) => ({
    name: sector,
    ventures: startups.filter((startup) => startup.category === sector).length,
  }));
}

// Countries come from both records, because a builder can sit in a hub that
// has no documented venture yet. Sorting by total keeps the busiest hubs at
// the top without hardcoding an editorial order.
export function buildCountrySummaries(
  builders: Builder[],
  startups: PublicStartup[]
): CountrySummary[] {
  const counts = new Map<string, { ventures: number; builders: number }>();

  const ensure = (name: string) => {
    const existing = counts.get(name);
    if (existing) return existing;

    const next = { ventures: 0, builders: 0 };
    counts.set(name, next);
    return next;
  };

  startups.forEach((startup) => {
    ensure(startup.country).ventures += 1;
  });

  builders.forEach((builder) => {
    ensure(builder.country).builders += 1;
  });

  return Array.from(counts.entries())
    .map(([name, count]) => ({
      name,
      flag: getCountryFlag(name),
      ventures: count.ventures,
      builders: count.builders,
      total: count.ventures + count.builders,
    }))
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
}
