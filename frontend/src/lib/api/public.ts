import { getApiBaseUrl, type ApiSuccessPayload } from "./client";
import type {
  Builder,
  FounderDrop,
  JourneyEntry,
  Startup,
  Story,
} from "@/types";
import type { EventItem } from "@/components/events/EventsDirectory";

export interface PublicStartup extends Startup {
  cheersCount?: number;
  needsRightNow?: string[];
  spotifyEpisodeUrl?: string;
  audioUrl?: string;
  status?: "pending" | "published";
}

async function serverGet<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${getApiBaseUrl()}${path}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiSuccessPayload<T>;
    return json.status === "success" ? json.data : null;
  } catch {
    return null;
  }
}

export async function fetchPublicBuilders(
  fallback: Builder[]
): Promise<Builder[]> {
  const data = await serverGet<{ builders: Builder[] }>("/builders?limit=50");
  if (data && data.builders.length > 0) {
    return data.builders;
  }
  return fallback;
}

export async function fetchPublicBuilderByUsername(
  username: string
): Promise<Builder | null> {
  const data = await serverGet<{ builder: Builder }>(
    `/builders/${encodeURIComponent(username)}`
  );
  return data?.builder ?? null;
}

export async function fetchPublicBuilderJourneys(
  username: string
): Promise<JourneyEntry[] | null> {
  const data = await serverGet<{ journeys: JourneyEntry[] }>(
    `/builders/${encodeURIComponent(username)}/journeys`
  );
  return data ? data.journeys : null;
}

export async function fetchPublicStartups(): Promise<PublicStartup[] | null> {
  const data = await serverGet<{ startups: PublicStartup[] }>(
    "/startups?limit=50"
  );
  return data ? data.startups : null;
}

export async function fetchPublicStartupBySlug(
  slug: string
): Promise<PublicStartup | null> {
  const data = await serverGet<{ startup: PublicStartup }>(
    `/startups/${encodeURIComponent(slug)}`
  );
  return data?.startup ?? null;
}

export async function fetchPublicStories(fallback: Story[]): Promise<Story[]> {
  const data = await serverGet<{ stories: Story[] }>("/stories?limit=50");
  if (data && data.stories.length > 0) {
    return data.stories;
  }
  return fallback;
}

export async function fetchPublicStoryBySlug(
  slug: string
): Promise<Story | null> {
  const data = await serverGet<{ story: Story }>(
    `/stories/${encodeURIComponent(slug)}`
  );
  return data?.story ?? null;
}

export async function fetchPublicFounderDrops(
  fallback: FounderDrop[]
): Promise<FounderDrop[]> {
  const data = await serverGet<{ founderDrops: FounderDrop[] }>(
    "/founder-drops?limit=50"
  );
  if (data && data.founderDrops.length > 0) {
    return data.founderDrops;
  }
  return fallback;
}

export async function fetchPublicFounderDropBySlug(
  slug: string
): Promise<FounderDrop | null> {
  const data = await serverGet<{ founderDrop: FounderDrop }>(
    `/founder-drops/${encodeURIComponent(slug)}`
  );
  return data?.founderDrop ?? null;
}

export async function fetchPublicEvents(
  fallback: EventItem[]
): Promise<EventItem[]> {
  const data = await serverGet<{ events: EventItem[] }>("/events?limit=50");
  if (data && data.events.length > 0) {
    return data.events;
  }
  return fallback;
}
