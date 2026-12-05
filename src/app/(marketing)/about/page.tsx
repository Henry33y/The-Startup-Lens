import type { Metadata } from "next";
import AboutMasthead from "@/components/about/hero/AboutMasthead";
import ProblemStatement from "@/components/about/sections/problem/ProblemStatement";
import IdentitySection from "@/components/about/sections/identity/IdentitySection";
import WhatWereNot from "@/components/about/sections/not/WhatWereNot";
import PrinciplesSection from "@/components/about/sections/principles/PrinciplesSection";
import HowWeOperate from "@/components/about/sections/operate/HowWeOperate";
import PlatformPillars from "@/components/about/sections/platform/PlatformPillars";
import WhyAfrica from "@/components/about/sections/africa/WhyAfrica";
import AboutCTA from "@/components/about/cta/AboutCTA";

export const metadata: Metadata = {
  title: "The Startup Lens | About",
  description:
    "Discover what The Startup Lens is, why it exists, and how we're helping make Africa's builders more visible.",
  openGraph: {
    title: "The Startup Lens | About",
    description:
      "Discover what The Startup Lens is, why it exists, and how we're helping make Africa's builders more visible.",
    url: "https://thestartuplens.com/about",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "The Startup Lens — About",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Startup Lens | About",
    description:
      "Discover what The Startup Lens is, why it exists, and how we're helping make Africa's builders more visible.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

export default function AboutPage() {
  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <AboutMasthead />
      <ProblemStatement />
      <IdentitySection />
      <WhatWereNot />
      <PrinciplesSection />
      <HowWeOperate />
      <PlatformPillars />
      <WhyAfrica />
      <AboutCTA />
    </main>
  );
}
