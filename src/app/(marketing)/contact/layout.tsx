import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact The Team | The Startup Lens",
  description:
    "Reach The Startup Lens research bureau, editorial reporters, or partnership desk.",
  openGraph: {
    title: "Contact The Team | The Startup Lens",
    description:
      "Reach The Startup Lens research bureau, editorial reporters, or partnership desk.",
    url: "https://thestartuplens.com/contact",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "Contact The Startup Lens",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact The Team | The Startup Lens",
    description:
      "Reach The Startup Lens research bureau, editorial reporters, or partnership desk.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
