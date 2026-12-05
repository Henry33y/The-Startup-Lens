import type { Metadata } from "next";
import { DEMO_BUILDERS } from "@/data/demo/builders";
import { STORY_STARTUPS } from "@/data/startupsStoryData";
import { DEMO_STORIES } from "@/data/demo/stories";
import { DEMO_FOUNDER_DROPS } from "@/data/demo/founder-drops";
import { normalizeDiscoveryState } from "@/components/discovery/index/model/searchDiscovery";
import DiscoveryMasthead from "@/components/discovery/hero/DiscoveryMasthead";
import DiscoveryIndex from "@/components/discovery/index/DiscoveryIndex";
import DiscoveryCTA from "@/components/discovery/cta/DiscoveryCTA";

export const metadata: Metadata = {
  title: "The Discovery Index • Look Closer | The Startup Lens",
  description:
    "Search the builders, startups, and stories shaping Africa. One index for emerging founders, early ventures, and the everyday realities behind them.",
  openGraph: {
    title: "The Discovery Index • Look Closer | The Startup Lens",
    description:
      "Search the builders, startups, and stories shaping Africa. One index for the people and ideas worth a closer look.",
    url: "https://thestartuplens.com/discover",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "The Startup Lens — Discovery",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Discovery Index • The Startup Lens",
    description:
      "Search the builders, startups, and stories shaping Africa.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

interface DiscoverPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function DiscoverPage({
  searchParams,
}: DiscoverPageProps) {
  const params = await searchParams;
  const initialState = normalizeDiscoveryState({
    q: firstValue(params.q),
    focus: firstValue(params.focus),
  });

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <DiscoveryMasthead
        builders={DEMO_BUILDERS}
        startups={STORY_STARTUPS}
        stories={DEMO_STORIES}
      />
      <DiscoveryIndex
        builders={DEMO_BUILDERS}
        startups={STORY_STARTUPS}
        stories={DEMO_STORIES}
        drops={DEMO_FOUNDER_DROPS}
        initialState={initialState}
      />
      <DiscoveryCTA />
    </main>
  );
}
