import { apiFetch, ApiError } from "./client";
import type { Builder, Category, JourneyEntry, Stage, Startup } from "@/types";

export const LOOKING_FOR_OPTIONS = [
  "Co-founder",
  "Feedback",
  "Beta Testers",
  "Technical Collaborator",
  "Early Users",
  "Design Partner",
] as const;

export interface BackendBuilder extends Builder {
  lookingFor: string[];
  badges?: string[];
  updatedAt?: string;
}

export interface BackendStartup extends Startup {
  founderUid?: string;
  needsRightNow?: string[];
  cheersCount?: number;
  status?: "pending" | "published";
}

export interface BackendConnection {
  id: string;
  fromUid: string;
  fromName: string;
  toUsername: string;
  toName: string;
  message: string;
  status: "pending" | "accepted" | "declined";
  createdAt: string;
}

export async function getMyBuilderApi(): Promise<BackendBuilder | null> {
  try {
    const data = await apiFetch<{ builder: BackendBuilder }>("/builders/me");
    return data.builder;
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}

export async function createMyBuilderApi(input: {
  username: string;
  displayName: string;
  role: string;
  bio: string;
  country: string;
  city?: string;
  avatarUrl: string;
  skills: string[];
  lookingFor: string[];
  startupName: string;
  stage: Stage;
}): Promise<BackendBuilder> {
  const data = await apiFetch<{ builder: BackendBuilder }>("/builders/me", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data.builder;
}

export async function updateMyBuilderApi(input: {
  displayName?: string;
  role?: string;
  bio?: string;
  country?: string;
  city?: string;
  avatarUrl?: string;
  skills?: string[];
  lookingFor?: string[];
  startupName?: string;
  stage?: Stage;
}): Promise<BackendBuilder> {
  const data = await apiFetch<{ builder: BackendBuilder }>("/builders/me", {
    method: "PUT",
    body: JSON.stringify(input),
  });
  return data.builder;
}

interface BackendBuilderMatch {
  builder: BackendBuilder;
  sharedTags: string[];
}

export async function getMyBuilderMatchesApi(): Promise<BackendBuilder[]> {
  try {
    const data = await apiFetch<{ matches: BackendBuilderMatch[] }>(
      "/builders/me/matches"
    );
    return (data.matches ?? []).map((match) => match.builder);
  } catch {
    return [];
  }
}

export async function getBuilderJourneysApi(
  username: string
): Promise<JourneyEntry[]> {
  try {
    const data = await apiFetch<{ journeys: JourneyEntry[] }>(
      `/builders/${encodeURIComponent(username)}/journeys`
    );
    return data.journeys;
  } catch {
    return [];
  }
}

export async function createJourneyApi(input: {
  startupId?: string;
  title: string;
  description: string;
  type: "milestone" | "update" | "launch";
  date: string;
  mediaUrl?: string;
}): Promise<JourneyEntry> {
  const data = await apiFetch<{ journey: JourneyEntry }>("/journeys", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data.journey;
}

export async function createStartupApi(input: {
  name: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  category: Category;
  stage: Stage;
  country: string;
  city?: string;
  needsRightNow?: string[];
}): Promise<BackendStartup> {
  const data = await apiFetch<{ startup: BackendStartup }>("/startups", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data.startup;
}

export async function updateStartupApi(
  id: string,
  input: Partial<{
    name: string;
    tagline: string;
    description: string;
    problem: string;
    solution: string;
    category: Category;
    stage: Stage;
    country: string;
    city?: string;
    needsRightNow?: string[];
  }>
): Promise<BackendStartup> {
  const data = await apiFetch<{ startup: BackendStartup }>(`/startups/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
  return data.startup;
}

export async function listConnectionsApi(): Promise<BackendConnection[]> {
  try {
    const data = await apiFetch<{ connections: BackendConnection[] }>(
      "/connections"
    );
    return data.connections;
  } catch {
    return [];
  }
}

export async function createConnectionApi(input: {
  toUsername: string;
  message: string;
}): Promise<BackendConnection> {
  const data = await apiFetch<{ connection: BackendConnection }>(
    "/connections",
    {
      method: "POST",
      body: JSON.stringify(input),
    }
  );
  return data.connection;
}

export async function cheerStartupApi(
  startupId: string
): Promise<{ cheersCount: number } | null> {
  try {
    const data = await apiFetch<{ startup: { cheersCount: number } }>(
      `/startups/${encodeURIComponent(startupId)}/cheer`,
      { method: "POST" }
    );
    return { cheersCount: data.startup.cheersCount };
  } catch {
    return null;
  }
}
