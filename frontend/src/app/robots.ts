import type { MetadataRoute } from "next";

const BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://thestartuplens.com"
).replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/login", "/signup", "/onboarding", "/dashboard"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
