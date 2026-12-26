import type { Metadata } from "next";
import { fetchPublicStartups } from "@/lib/api/public";
import { normalizeStartupFilters } from "@/components/startups/directory/model/filterStartups";
import StartupsMasthead from "@/components/startups/hero/StartupsMasthead";
import StartupDirectory from "@/components/startups/directory/StartupDirectory";
import StartupsCTA from "@/components/startups/cta/StartupsCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/startups" },
  title: "Startup Directory • The Stories Shaping Africa | The Startup Lens",
  description:
    "Discover the human grit, everyday realities, and relatable problems African founders are tackling across Accra, Lagos, Nairobi, Tunis, and Kigali.",
  openGraph: {
    title: "Startup Directory • Stories from the Ground | The Startup Lens",
    description:
      "Discover the human stories, everyday realities, and relatable problems African founders are tackling before everyone else catches on.",
    url: "/startups",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "The Startup Lens — Startups Directory",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Startup Directory • The Startup Lens",
    description:
      "Discover the human grit and everyday realities behind African startups.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

interface StartupsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function StartupsPage({ searchParams }: StartupsPageProps) {
  const params = await searchParams;
  const startups = await fetchPublicStartups();
  const initialFilters = normalizeStartupFilters({
    q: firstValue(params.q),
    category: firstValue(params.category),
    country: firstValue(params.country),
    stage: firstValue(params.stage),
  });

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <StartupsMasthead startups={startups} />
      <div className="lens-section-light">
        <StartupDirectory
          startups={startups}
          initialFilters={initialFilters}
        />
      </div>
      <StartupsCTA />
    </main>
  );
}
