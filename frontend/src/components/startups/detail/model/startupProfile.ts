import type { Builder } from "@/types";
import type { PublicStartup } from "@/lib/api/public";
import { getCountryFlag } from "@/data/startupTaxonomy";

export interface StartupFounder {
  name: string;
  role: string;
  avatarUrl: string;
  context?: string;
  builderUsername?: string;
}

export interface StartupProfile {
  id: string;
  slug: string;
  name: string;
  category: string;
  stage: string;
  city: string;
  country: string;
  countryFlag: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  coverImageUrl: string;
  createdAt: string;
  founders: StartupFounder[];
  metrics?: Record<string, string | undefined>;
  cheersCount: number;
  needsRightNow: string[];
  audioUrl?: string;
  spotifyEpisodeUrl?: string;
}

function findFounderBuilder(
  startup: PublicStartup,
  founder: PublicStartup["founders"][number],
  index: number,
  builders: Builder[]
): Builder | undefined {
  const founderId = startup.founderIds?.[index];
  if (founderId) {
    const byId = builders.find((builder) => builder.id === founderId);
    if (byId) return byId;
  }

  return builders.find(
    (builder) =>
      builder.displayName.toLowerCase() === founder.name.toLowerCase()
  );
}

export function toStartupProfile(
  startup: PublicStartup,
  builders: Builder[] = []
): StartupProfile {
  return {
    id: startup.id,
    slug: startup.slug,
    name: startup.name,
    category: startup.category,
    stage: startup.stage,
    city: startup.city ?? "",
    country: startup.country,
    countryFlag: getCountryFlag(startup.country),
    tagline: startup.tagline,
    description: startup.description,
    problem: startup.problem,
    solution: startup.solution,
    coverImageUrl: startup.coverImageUrl ?? "",
    createdAt: startup.createdAt,
    founders: startup.founders.map((founder, index) => ({
      name: founder.name,
      role: founder.role,
      avatarUrl: founder.avatarUrl,
      builderUsername: findFounderBuilder(startup, founder, index, builders)
        ?.username,
    })),
    metrics: startup.metrics,
    cheersCount: startup.cheersCount ?? 0,
    needsRightNow: startup.needsRightNow ?? [],
    audioUrl: startup.audioUrl,
    spotifyEpisodeUrl: startup.spotifyEpisodeUrl,
  };
}

export function getRelatedStartups(
  current: PublicStartup,
  startups: PublicStartup[],
  builders: Builder[] = [],
  limit = 3
): StartupProfile[] {
  return startups
    .filter((startup) => startup.slug.toLowerCase() !== current.slug.toLowerCase())
    .sort((a, b) => {
      const aMatch = a.category === current.category ? 1 : 0;
      const bMatch = b.category === current.category ? 1 : 0;
      return bMatch - aMatch || a.name.localeCompare(b.name);
    })
    .slice(0, limit)
    .map((startup) => toStartupProfile(startup, builders));
}

export function startupStats(startup: PublicStartup): {
  label: string;
  value: string;
}[] {
  return Object.entries(startup.metrics ?? {})
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => ({
      label: label
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/^./, (char) => char.toUpperCase()),
      value: String(value),
    }));
}
