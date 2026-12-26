import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Startup Lens",
    short_name: "Startup Lens",
    description:
      "Documenting Ghana's builders first — founders, startups, stories and events, on the record while the work happens.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0F18",
    theme_color: "#0A0F18",
    icons: [
      { src: "/logos/shirt-logo.png", sizes: "any", type: "image/png" },
    ],
  };
}
