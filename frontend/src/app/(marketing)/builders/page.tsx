import type { Metadata } from "next";
import { DEMO_BUILDERS } from "@/data/demo/builders";
import { fetchPublicBuilders } from "@/lib/api/public";
import BuildersMasthead from "@/components/builders/hero/BuildersMasthead";
import BuildersDirectory from "@/components/builders/directory/BuildersDirectory";
import BuildersCTA from "@/components/builders/cta/BuildersCTA";

export const metadata: Metadata = {
  title: "Builders on Radar | The Startup Lens",
  description:
    "Discover emerging African founders, engineers, and operators building the next generation of technological infrastructure before everyone else catches on.",
  openGraph: {
    title: "Builders on Radar | The Startup Lens",
    description:
      "Discover emerging African founders, engineers, and operators building the next generation of tech.",
    url: "https://thestartuplens.com/builders",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "The Startup Lens — Builders",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Builders on Radar | The Startup Lens",
    description: "Discover emerging African founders and operators.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

interface BuildersPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function BuildersPage({ searchParams }: BuildersPageProps) {
  const params = await searchParams;
  const builders = await fetchPublicBuilders(DEMO_BUILDERS);

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <BuildersMasthead builders={builders} />
      <div className="lens-section-light">
        <BuildersDirectory
          builders={builders}
          initialFilters={{
            query: firstValue(params.q),
            stage: firstValue(params.stage),
            country: firstValue(params.country),
          }}
        />
      </div>
      <BuildersCTA />
    </main>
  );
}
