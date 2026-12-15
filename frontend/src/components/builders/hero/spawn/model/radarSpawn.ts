import { Builder } from "@/types";

export const SPAWN_INTERVAL_MS = 2200;
export const SPAWN_LIFETIME_MS = 8000;
export const MAX_ACTIVE_SPAWNS = 4;

const RADAR_CENTER_PERCENT = 50;
const MAX_SPAWN_RADIUS_PERCENT = 38;
const MIN_SPAWN_DISTANCE_PERCENT = 12;
const POSITION_ATTEMPTS = 12;
const CITY_JITTER_PERCENT = 1.8;
const EDGE_PADDING_PERCENT = 3;

export interface RadarNode {
  key: string;
  builder: Builder;
  top: number;
  left: number;
}

interface MapPoint {
  top: number;
  left: number;
}

// Percentages are measured against the Africa artwork box, not the square
// radar panel. Each coordinate is projected from the city's lat/lon onto the
// silhouette bounds in public/africa_outline.svg.
const CITY_ANCHORS: Record<string, MapPoint> = {
  Accra: { top: 44.93, left: 27.82 },
  Dakar: { top: 34.58, left: 5.56 },
  Lagos: { top: 43.88, left: 32.42 },
  "Cape Town": { top: 89.82, left: 51.8 },
  Nairobi: { top: 52.76, left: 75.5 },
  Kigali: { top: 53.5, left: 66.78 },
};

// Country anchors matter for real profiles that omit a city. They reuse the
// capital or dominant tech hub so every African country still lands on the map.
const COUNTRY_ANCHORS: Record<string, MapPoint> = {
  Ghana: CITY_ANCHORS.Accra,
  Senegal: CITY_ANCHORS.Dakar,
  Nigeria: CITY_ANCHORS.Lagos,
  "South Africa": CITY_ANCHORS["Cape Town"],
  Kenya: CITY_ANCHORS.Nairobi,
  Rwanda: CITY_ANCHORS.Kigali,
};

const FALLBACK_POSITIONS = [
  { top: 19, left: 61 },
  { top: 35, left: 23 },
  { top: 56, left: 71 },
  { top: 75, left: 35 },
  { top: 27, left: 45 },
  { top: 69, left: 57 },
] as const;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function getBuilderAnchor(builder: Builder): MapPoint | null {
  return (
    CITY_ANCHORS[builder.city ?? ""] ??
    COUNTRY_ANCHORS[builder.country] ??
    null
  );
}

// Reduced motion keeps the full roster visible, parked on each builder's hub
// so the map still communicates where everyone is building from.
export function buildStaticNodes(builders: Builder[]): RadarNode[] {
  return builders.map((builder, index) => {
    const anchor =
      getBuilderAnchor(builder) ??
      FALLBACK_POSITIONS[index % FALLBACK_POSITIONS.length];

    return {
      key: builder.id,
      builder,
      ...anchor,
    };
  });
}

function randomPoint(): MapPoint {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.sqrt(Math.random()) * MAX_SPAWN_RADIUS_PERCENT;

  return {
    top: RADAR_CENTER_PERCENT + Math.sin(angle) * radius,
    left: RADAR_CENTER_PERCENT + Math.cos(angle) * radius,
  };
}

function jitterAround(anchor: MapPoint): MapPoint {
  const offset = () => (Math.random() * 2 - 1) * CITY_JITTER_PERCENT;

  return {
    top: clamp(anchor.top + offset(), EDGE_PADDING_PERCENT, 100 - EDGE_PADDING_PERCENT),
    left: clamp(anchor.left + offset(), EDGE_PADDING_PERCENT, 100 - EDGE_PADDING_PERCENT),
  };
}

// Builders spawn just off their own city marker. The retry loop only matters
// when two builders share a hub and the jitter would stack them.
export function pickSpawnPosition(builder: Builder, active: RadarNode[]) {
  const anchor = getBuilderAnchor(builder);
  let candidate = anchor ? jitterAround(anchor) : randomPoint();

  for (let attempt = 0; attempt < POSITION_ATTEMPTS; attempt += 1) {
    candidate = anchor ? jitterAround(anchor) : randomPoint();

    const hasRoom = active.every(
      (node) =>
        Math.hypot(
          node.left - candidate.left,
          node.top - candidate.top
        ) >= MIN_SPAWN_DISTANCE_PERCENT
    );

    if (hasRoom) break;
  }

  return candidate;
}
