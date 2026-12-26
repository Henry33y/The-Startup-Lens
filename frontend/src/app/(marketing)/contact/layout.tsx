import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact The Team | The Startup Lens",
  description:
    "Story tips, partnership enquiries, event coverage and corrections — contact The Startup Lens.",
  openGraph: {
    title: "Contact The Team | The Startup Lens",
    description:
      "Story tips, partnership enquiries, event coverage and corrections — contact The Startup Lens.",
    url: "/contact",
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
      "Story tips, partnership enquiries, event coverage and corrections — contact The Startup Lens.",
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
