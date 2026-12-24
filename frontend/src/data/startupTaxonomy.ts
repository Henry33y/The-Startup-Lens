import type { Category } from "@/types";

export const ALL_CATEGORIES = "All Categories" as const;
export const ALL_COUNTRIES = "All Countries" as const;
export const ALL_STAGES = "All Stages" as const;

export const STARTUP_CATEGORIES: Category[] = [
  "AI",
  "Fintech",
  "Health",
  "Agriculture",
  "Climate",
  "EdTech",
  "E-Commerce",
];

export const SECTOR_CATEGORIES: (Category | typeof ALL_CATEGORIES)[] = [
  ALL_CATEGORIES,
  ...STARTUP_CATEGORIES,
];

export const STARTUP_STAGES = ["Idea", "MVP", "Launched"] as const;
export type StartupStage = (typeof STARTUP_STAGES)[number];

export const JOURNEY_STAGES: {
  stage: StartupStage;
  label: string;
  color: string;
  dotClass: string;
}[] = [
  {
    stage: "Idea",
    label: "Idea",
    color: "#F59E0B",
    dotClass: "bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.6)]",
  },
  {
    stage: "MVP",
    label: "MVP",
    color: "#38BDF8",
    dotClass: "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]",
  },
  {
    stage: "Launched",
    label: "Launched",
    color: "#10B981",
    dotClass: "bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]",
  },
];

const COUNTRY_FLAGS: Record<string, string> = {
  Ghana: "🇬🇭",
  Nigeria: "🇳🇬",
  Kenya: "🇰🇪",
  Tunisia: "🇹🇳",
  Rwanda: "🇷🇼",
  Senegal: "🇸🇳",
  "South Africa": "🇿🇦",
  Egypt: "🇪🇬",
  Uganda: "🇺🇬",
  Ethiopia: "🇪🇹",
  Zambia: "🇿🇲",
  Mozambique: "🇲🇿",
  Zimbabwe: "🇿🇼",
  Botswana: "🇧🇼",
  "Ivory Coast": "🇨🇮",
  "Côte d'Ivoire": "🇨🇮",
  Namibia: "🇳🇦",
  Morocco: "🇲🇦",
  Algeria: "🇩🇿",
  Tanzania: "🇹🇿",
  Cameroon: "🇨🇲",
};

export function getCountryFlag(country: string): string {
  return COUNTRY_FLAGS[country] ?? "🌍";
}

const COUNTRY_CODES: Record<string, string> = {
  Ghana: "GH",
  Nigeria: "NG",
  Kenya: "KE",
  Tunisia: "TN",
  Rwanda: "RW",
  Senegal: "SN",
  "South Africa": "ZA",
  Egypt: "EG",
  Uganda: "UG",
  Ethiopia: "ET",
  Zambia: "ZM",
  Mozambique: "MZ",
  Zimbabwe: "ZW",
  Botswana: "BW",
  "Ivory Coast": "CI",
  "Côte d'Ivoire": "CI",
  Namibia: "NA",
  Morocco: "MA",
  Algeria: "DZ",
  Tanzania: "TZ",
  Cameroon: "CM",
};

export function getCountryCode(country: string): string {
  return COUNTRY_CODES[country] ?? country.slice(0, 2).toUpperCase();
}
