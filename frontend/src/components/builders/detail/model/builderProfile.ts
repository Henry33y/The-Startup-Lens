import { DEMO_BUILDERS } from "@/data/demo/builders";
import { DEMO_STARTUPS } from "@/data/demo/startups";
import { DEMO_JOURNEYS } from "@/data/demo/journeys";
import { DEMO_FOUNDER_DROPS } from "@/data/demo/founder-drops";

const JOINED_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  month: "short",
  year: "numeric",
};

const RELATED_BUILDERS_LIMIT = 3;

function normalizeUsername(value: string): string {
  return value.toLowerCase().replace(/[-_]/g, "");
}

// Demo profiles fall back to the first builder so any test username still
// renders a profile. The real API should return null instead and let the
// page call notFound().
export function getBuilderProfile(username: string) {
  const normalized = normalizeUsername(username);

  const builder =
    DEMO_BUILDERS.find((b) => normalizeUsername(b.username) === normalized) ||
    DEMO_BUILDERS.find((b) => normalizeUsername(b.displayName) === normalized) ||
    DEMO_BUILDERS[0];

  const builderIndex = DEMO_BUILDERS.indexOf(builder);

  const startup = DEMO_STARTUPS.find(
    (s) =>
      s.id === builder.startupIds[0] ||
      s.name.toLowerCase() === builder.startupName.toLowerCase()
  );

  // A builder without their own journey entries still gets the demo timeline
  // so the profile never renders an empty chronology.
  const builderJourneys = DEMO_JOURNEYS.filter(
    (j) => j.builderId === builder.id
  );
  const journeys =
    builderJourneys.length > 0 ? builderJourneys : DEMO_JOURNEYS;

  const founderDrop = DEMO_FOUNDER_DROPS.find(
    (fd) => fd.founderName.toLowerCase() === builder.displayName.toLowerCase()
  );

  const relatedBuilders = DEMO_BUILDERS.filter(
    (b) => b.id !== builder.id
  ).slice(0, RELATED_BUILDERS_LIMIT);

  const joinedDate = new Date(builder.createdAt).toLocaleDateString(
    "en-US",
    JOINED_DATE_FORMAT
  );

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
