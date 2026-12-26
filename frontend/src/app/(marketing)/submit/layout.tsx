import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/submit" },
  title: "Submit a Startup or Story | The Startup Lens",
  description:
    "Submit your early-stage African startup for radar tracking or pitch an authentic behind-the-scenes builder story.",
  openGraph: {
    title: "Submit a Startup or Story | The Startup Lens",
    description:
      "Submit your early-stage African startup for radar tracking or pitch an authentic behind-the-scenes builder story.",
    url: "/submit",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "Submit to The Startup Lens",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Submit a Startup or Story | The Startup Lens",
    description:
      "Submit your early-stage African startup for radar tracking or pitch an authentic behind-the-scenes builder story.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

export default function SubmitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
