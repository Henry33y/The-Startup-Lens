import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: "The Startup Lens | See What's Being Built Next",
  description:
    "The African startup ecosystem platform focused on discovering, documenting, and amplifying early-stage builders before everyone else catches on.",
  icons: {
    icon: "/logos/shirt-logo.png",
    shortcut: "/logos/shirt-logo.png",
    apple: "/logos/shirt-logo.png",
  },
  keywords: [
    "African startups",
    "African founders",
    "Build in Public Africa",
    "African Tech Ecosystem",
    "Early stage startups Africa",
    "Lagos tech",
    "Nairobi startups",
  ],
  authors: [{ name: "The Startup Lens Team" }],
  openGraph: {
    title: "The Startup Lens | See What's Being Built Next",
    description:
      "Discover early-stage African founders, startups, and progress before everyone else catches on.",
    url: "https://thestartuplens.com",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "The Startup Lens Brand Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Startup Lens | See What's Being Built Next",
    description: "Discover early-stage African builders and raw startup progress.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300..800&family=Montserrat:ital,wght@0,300..900;1,300..900&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-tsl-black text-tsl-white selection:bg-tsl-blue selection:text-tsl-black antialiased"
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
