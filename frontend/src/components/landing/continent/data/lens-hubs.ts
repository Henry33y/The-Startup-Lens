export interface LensHub {
  city: string;
  country: string;
  builders: number;
  slug: string;
}

export const LENS_HUBS: LensHub[] = [
  { city: "Lagos", country: "NG", builders: 318, slug: "lagos" },
  { city: "Nairobi", country: "KE", builders: 187, slug: "nairobi" },
  { city: "Cape Town", country: "ZA", builders: 231, slug: "cape-town" },
  { city: "Accra", country: "GH", builders: 124, slug: "accra" },
  { city: "Kigali", country: "RW", builders: 96, slug: "kigali" },
  { city: "Dakar", country: "SN", builders: 74, slug: "dakar" },
  { city: "Cairo", country: "EG", builders: 143, slug: "cairo" },
  { city: "Kampala", country: "UG", builders: 68, slug: "kampala" },
];

export const LENS_HUB_STEP_DEGREES = 360 / LENS_HUBS.length;
