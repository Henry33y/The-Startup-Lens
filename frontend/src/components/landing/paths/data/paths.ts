export interface LandingPath {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  highlight: boolean;
}

export const PATHS: LandingPath[] = [
  {
    id: "explorer",
    eyebrow: "For the curious",
    title: "Read the signal.",
    description:
      "Follow the builders, startups, and stories shaping Africa's next decade. No noise, no press-release theatre.",
    ctaLabel: "Start exploring",
    ctaHref: "/discover",
    highlight: false,
  },
  {
    id: "builder",
    eyebrow: "For the builders",
    title: "Be the signal.",
    description:
      "A home for your work while you're still in it. Document the process, get discovered, and meet the people who can help.",
    ctaLabel: "Create your profile",
    ctaHref: "/signup",
    highlight: true,
  },
];
