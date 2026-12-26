export type SiteContentMap = Record<string, Record<string, unknown>>;

export interface HeroContent {
  visible: boolean;
  badge: string;
  headlineLead: string;
  headlineHighlight: string;
  subcopy: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  proofSuffix: string;
}

export const HERO_DEFAULTS: HeroContent = {
  visible: true,
  badge: "Documenting Africa's unseen builders",
  headlineLead: "See what's being built before the",
  headlineHighlight: "headlines.",
  subcopy: "Documenting Africa's founders and early-stage startups while the work is still happening.",
  primaryCtaLabel: "Explore Stories",
  primaryCtaHref: "/stories",
  secondaryCtaLabel: "Join the Lens",
  secondaryCtaHref: "/signup",
  proofSuffix: "documenting in public",
};

export interface FooterContent {
  visible: boolean;
  headlineLead: string;
  headlineHighlight: string;
  subcopy: string;
  blurb: string;
  badge: string;
}

export const FOOTER_DEFAULTS: FooterContent = {
  visible: true,
  headlineLead: "Don't miss the",
  headlineHighlight: "signal.",
  subcopy: "Stories, builders and startups worth watching.",
  blurb: "The Bloomberg + YouTube + LinkedIn for early-stage African builders. We discover, document, and amplify founders shaping Africa's tech future before everyone else catches on.",
  badge: "African ecosystem, in real time",
};

export interface ContactContent {
  eyebrow: string;
  headlineLead: string;
  headlineHighlight: string;
  description: string;
  editorialEmail: string;
  partnershipsEmail: string;
}

export const CONTACT_DEFAULTS: ContactContent = {
  eyebrow: "Communications · Contact desk",
  headlineLead: "Contact the",
  headlineHighlight: "team.",
  description: "Reach our research bureau, editorial reporters, or platform team directly.",
  editorialEmail: "editorial@thestartuplens.com",
  partnershipsEmail: "partners@thestartuplens.com",
};

export function resolveContent<T extends object>(defaults: T, remote?: Record<string, unknown> | null): T {
  if (!remote) return defaults;
  const merged = { ...defaults } as Record<string, unknown>;
  for (const key of Object.keys(defaults)) {
    const value = remote[key];
    if (typeof value === typeof merged[key] && value !== "") merged[key] = value;
  }
  return merged as T;
}

export const SITE_CONTENT_SECTIONS: { key: string; label: string; fields: string[] }[] = [
  { key: "home.hero", label: "Home · Hero", fields: ["badge", "headlineLead", "headlineHighlight", "subcopy", "primaryCtaLabel", "primaryCtaHref", "secondaryCtaLabel", "secondaryCtaHref", "proofSuffix"] },
  { key: "home.proof", label: "Home · Proof / hubs", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "home.manifesto", label: "Home · Manifesto", fields: ["eyebrow", "headlineLead", "headlineHighlight", "body"] },
  { key: "home.lenses", label: "Home · Lenses", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "home.journal", label: "Home · Journal", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "home.faq", label: "Home · FAQ", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "home.closing", label: "Home · Closing", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description", "primaryCtaLabel", "primaryCtaHref"] },
  { key: "stories.masthead", label: "Stories · Masthead", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "stories.cta", label: "Stories · CTA", fields: ["headlineLead", "headlineHighlight", "description", "ctaLabel", "ctaHref"] },
  { key: "builders.masthead", label: "Builders · Masthead", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "builders.cta", label: "Builders · CTA", fields: ["headlineLead", "headlineHighlight", "description", "ctaLabel", "ctaHref"] },
  { key: "startups.masthead", label: "Startups · Masthead", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "startups.cta", label: "Startups · CTA", fields: ["headlineLead", "headlineHighlight", "description", "ctaLabel", "ctaHref"] },
  { key: "events.page", label: "Events · Page", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "founderDrops.page", label: "Founder Drops · Page", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "discover.page", label: "Services / Discover · Page", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description", "ctaLabel", "ctaHref"] },
  { key: "discover.services", label: "Services · Offerings", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "community.page", label: "Community · Page", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description", "whatsappCommunityUrl", "whatsappChannelUrl"] },
  { key: "submit.page", label: "Submit · Page", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "about.masthead", label: "About / Team · Masthead", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "about.problem", label: "About · Problem", fields: ["eyebrow", "headlineLead", "headlineHighlight", "body"] },
  { key: "about.identity", label: "About · Identity", fields: ["eyebrow", "headlineLead", "headlineHighlight", "body"] },
  { key: "about.founder", label: "About · Founder & team", fields: ["eyebrow", "headlineLead", "headlineHighlight", "founderName", "founderRole", "founderBio"] },
  { key: "about.pillars", label: "About · Pillars", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description"] },
  { key: "about.cta", label: "About · CTA", fields: ["headlineLead", "headlineHighlight", "description", "ctaLabel", "ctaHref"] },
  { key: "contact.page", label: "Contact · Page", fields: ["eyebrow", "headlineLead", "headlineHighlight", "description", "editorialEmail", "partnershipsEmail"] },
  { key: "global.footer", label: "Footer", fields: ["headlineLead", "headlineHighlight", "subcopy", "blurb", "badge"] },
  { key: "global.nav", label: "Navigation", fields: ["ctaLabel", "ctaHref"] },
];
