import type { Builder, FounderDrop, JourneyEntry, Startup } from "@/types";

const JOINED_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  month: "short",
  year: "numeric",
};

const RELATED_BUILDERS_LIMIT = 3;

interface BuilderProfileInput {
  builder: Builder;
  allBuilders: Builder[];
  startups: Startup[];
  journeys: JourneyEntry[];
  founderDrops: FounderDrop[];
}

function formatJoinedDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleDateString("en-US", JOINED_DATE_FORMAT);
}

function relatedScore(builder: Builder, candidate: Builder): number {
  let score = 0;

  if (
    builder.country &&
    candidate.country.toLowerCase() === builder.country.toLowerCase()
  ) {
    score += 20;
  }

  if (
    builder.city &&
    candidate.city &&
    candidate.city.toLowerCase() === builder.city.toLowerCase()
  ) {
    score += 15;
  }

  if (builder.stage.toLowerCase() === candidate.stage.toLowerCase()) {
    score += 10;
  }

  const skills = new Set(builder.skills.map((skill) => skill.toLowerCase()));
  score += candidate.skills.filter((skill) => skills.has(skill.toLowerCase()))
    .length * 5;

  return score;
}

// Everything on the builder profile is derived from live records: the builder
// itself, their startups, journeys, founder drops, and the wider directory for
// related profiles.
export function getBuilderProfileData({
  builder,
  allBuilders,
  startups,
  journeys,
  founderDrops,
}: BuilderProfileInput) {
  const builderIndex = Math.max(
    allBuilders.findIndex((item) => item.id === builder.id),
    0
  );

  const startup =
    startups.find((item) => builder.startupIds.includes(item.id)) ??
    startups.find(
      (item) => item.name.toLowerCase() === builder.startupName.toLowerCase()
    ) ??
    null;

  const founderDrop =
    founderDrops.find(
      (drop) =>
        drop.founderName.toLowerCase() === builder.displayName.toLowerCase()
    ) ?? null;

  const relatedBuilders = allBuilders
    .filter((candidate) => candidate.id !== builder.id)
    .sort(
      (a, b) =>
        relatedScore(builder, b) - relatedScore(builder, a) ||
        a.displayName.localeCompare(b.displayName)
    )
    .slice(0, RELATED_BUILDERS_LIMIT);

  const joinedDate = formatJoinedDate(builder.createdAt);

  const stats = [
    {
      label: "Milestones",
      value: String(journeys.length).padStart(2, "0"),
    },
    {
      label: "Domains",
      value: String(builder.skills.length).padStart(2, "0"),
    },
    { label: "Stage", value: builder.stage.toUpperCase() },
  ];

  return {
    builder,
    builderIndex,
    startup,
    journeys,
    founderDrop,
    relatedBuilders,
    joinedDate,
    stats,
  };
}
