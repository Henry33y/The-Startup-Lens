import type { Metadata } from "next";
import { DEMO_STORIES } from "@/data/demo/stories";
import { fetchPublicStories } from "@/lib/api/public";
import StoriesMasthead from "@/components/stories/hero/StoriesMasthead";
import FeaturedStory from "@/components/stories/featured/FeaturedStory";
import StoryFeed from "@/components/stories/feed/StoryFeed";
import StoriesCTA from "@/components/stories/cta/StoriesCTA";

export const metadata: Metadata = {
  title: "Stories from the Build | The Startup Lens",
  description:
    "The people, ideas, experiments and lessons behind Africa's emerging startups. Read authentic accounts of building early-stage companies across the continent.",
  openGraph: {
    title: "Stories from the Build | The Startup Lens",
    description:
      "The people, ideas, experiments and lessons behind Africa's emerging startups.",
    url: "https://thestartuplens.com/stories",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "The Startup Lens — Stories",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stories from the Build | The Startup Lens",
    description:
      "The people, ideas, experiments and lessons behind Africa's emerging startups.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

export default async function StoriesListingPage() {
  const stories = await fetchPublicStories(DEMO_STORIES);
  const featuredStory =
    stories.find((story) => story.featured) || stories[0];
  const latestStories = stories.filter(
    (story) => story.id !== featuredStory.id
  );

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <StoriesMasthead />
      <div className="lens-section-light">
        <FeaturedStory story={featuredStory} />
        <StoryFeed stories={latestStories} />
      </div>
      <StoriesCTA />
    </main>
  );
}
