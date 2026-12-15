export interface ProductCopy {
  eyebrow: string;
  title: string;
  titleMuted: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const BUILDER_COPY: ProductCopy = {
  eyebrow: "For builders",
  title: "Your work deserves",
  titleMuted: "a paper trail.",
  description:
    "Create a home for the build while you're still in it. Document progress, share the messy parts, and let the right people find you before the launch.",
  bullets: [
    "A profile that grows with the work",
    "Publish a build log in minutes",
    "Get surfaced in the Lens and discovery",
  ],
  ctaLabel: "Create your builder profile",
  ctaHref: "/signup",
};

export const DISCOVERY_COPY: ProductCopy = {
  eyebrow: "For the curious",
  title: "Follow the signal,",
  titleMuted: "not the noise.",
  description:
    "Search the continent by city, sector, or stage. Follow the builders and startups you want to keep an eye on, then watch the story develop.",
  bullets: [
    "Search across builders, startups, and stories",
    "Filter by city, sector, and stage",
    "Follow the work and save what matters",
  ],
  ctaLabel: "Explore discovery",
  ctaHref: "/discover",
};
