import type { MetadataRoute } from "next";
import { DEMO_BUILDERS } from "@/data/demo/builders";
import { DEMO_FOUNDER_DROPS } from "@/data/demo/founder-drops";
import { DEMO_STARTUPS } from "@/data/demo/startups";
import { DEMO_STORIES } from "@/data/demo/stories";

const BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://thestartuplens.com"
).replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/stories`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/builders`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/startups`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/discover`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/founder-drops`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/events`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/community`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/submit`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const storyRoutes: MetadataRoute.Sitemap = DEMO_STORIES.filter(
    (story) => story.published
  ).map((story) => ({
    url: `${BASE_URL}/stories/${story.slug}`,
    lastModified: new Date(story.updatedAt || story.createdAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const builderRoutes: MetadataRoute.Sitemap = DEMO_BUILDERS.map((builder) => ({
    url: `${BASE_URL}/builders/${builder.username}`,
    lastModified: new Date(builder.createdAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const startupRoutes: MetadataRoute.Sitemap = DEMO_STARTUPS.map((startup) => ({
    url: `${BASE_URL}/startups/${startup.slug}`,
    lastModified: new Date(startup.updatedAt || startup.createdAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const founderDropRoutes: MetadataRoute.Sitemap = DEMO_FOUNDER_DROPS.map(
    (drop) => ({
      url: `${BASE_URL}/founder-drops/${drop.slug}`,
      lastModified: new Date(drop.createdAt),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    ...staticRoutes,
    ...storyRoutes,
    ...builderRoutes,
    ...startupRoutes,
    ...founderDropRoutes,
  ];
}
