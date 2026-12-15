import { DEMO_BUILDERS } from "@/data/demo/builders";
import { DEMO_STARTUPS } from "@/data/demo/startups";
import {
  COUNTRIES,
  STORY_STARTUPS,
  type StoryStartup,
} from "@/data/startupsStoryData";
import type { Builder, Startup } from "@/types";

export interface StartupFounder {
  name: string;
  role: string;
  avatarUrl: string;
  context?: string;
}

export interface StartupProfile {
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
  story?: StoryStartup;
}

function findStory(slug: string): StoryStartup | undefined {
  return STORY_STARTUPS.find(
    (startup) => startup.slug.toLowerCase() === slug.toLowerCase()
  );
}

function findDemo(slug: string): Startup | undefined {
  return DEMO_STARTUPS.find(
    (startup) => startup.slug.toLowerCase() === slug.toLowerCase()
  );
}

function flagForCountry(country: string): string {
  return (
    COUNTRIES.find(
      (entry) => entry.name.toLowerCase() === country.toLowerCase()
    )?.flag ?? "🌍"
  );
}

function toFounder(founder: Startup["founders"][number]): StartupFounder {
  return {
    name: founder.name,
    role: founder.role,
    avatarUrl: founder.avatarUrl,
  };
}

// The directory uses the rich editorial records while the detail route was
// originally wired to the shorter demo records. Merging them here means an
// overlapping slug renders the full story, and demo-only slugs still resolve
// instead of falling back to the wrong startup.
export function getStartupProfile(slug: string): StartupProfile | null {
  const story = findStory(slug);
  const demo = findDemo(slug);

  if (!story && !demo) return null;

  const country = story?.country ?? demo?.country ?? "";

  return {
    slug: story?.slug ?? demo?.slug ?? slug,
    name: story?.name ?? demo?.name ?? "",
    category: story?.category ?? demo?.category ?? "",
    stage: story?.stage ?? demo?.stage ?? "",
    city: story?.city ?? demo?.city ?? "",
    country,
    countryFlag: story?.countryFlag ?? flagForCountry(country),
    tagline: story?.oneLiner ?? demo?.tagline ?? "",
    description: demo?.description ?? story?.everydayReality ?? "",
    problem: demo?.problem ?? "",
    solution: demo?.solution ?? "",
    coverImageUrl: story?.coverImageUrl ?? demo?.coverImageUrl ?? "",
    createdAt: demo?.createdAt ?? "",
    founders: story ? story.founders : (demo?.founders ?? []).map(toFounder),
    story,
  };
}

export function getRelatedStartups(
  slug: string,
  limit = 3
): StartupProfile[] {
  const seen = new Set<string>();
  const profiles: StartupProfile[] = [];

  for (const candidate of [...STORY_STARTUPS, ...DEMO_STARTUPS]) {
    const candidateSlug = candidate.slug.toLowerCase();

    if (candidateSlug === slug.toLowerCase()) continue;
    if (seen.has(candidateSlug)) continue;

    seen.add(candidateSlug);

    const profile = getStartupProfile(candidate.slug);
    if (!profile) continue;

    profiles.push(profile);
    if (profiles.length === limit) break;
  }

  return profiles;
}

export function getFounderBuilder(name: string): Builder | null {
  return (
    DEMO_BUILDERS.find(
      (builder) => builder.displayName.toLowerCase() === name.toLowerCase()
    ) ?? null
  );
}
