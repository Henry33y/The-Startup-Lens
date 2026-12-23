import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Startup Lens",
  url: "https://thestartuplens.com",
  logo: "https://thestartuplens.com/logos/TheStartUPLens-Logo-white.png",
  description:
    "An African storytelling and ecosystem media platform documenting the people, ideas, and startups building the future.",
  founder: {
    "@type": "Person",
    name: "Dennis Opoku Asiedu",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0F18",
  colorScheme: "dark",
};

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-tsl-blue focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-tsl-black"
        >
          Skip to content
        </a>
        <Navbar />
        <div id="main-content" tabIndex={-1} className="outline-none">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
