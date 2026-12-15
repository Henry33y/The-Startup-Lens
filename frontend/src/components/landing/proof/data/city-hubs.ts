export interface CityHub {
  name: string;
  code: string;
}

export const CITY_HUBS: CityHub[] = [
  { name: "Lagos", code: "NG" },
  { name: "Nairobi", code: "KE" },
  { name: "Accra", code: "GH" },
  { name: "Cape Town", code: "ZA" },
  { name: "Kigali", code: "RW" },
  { name: "Dakar", code: "SN" },
  { name: "Cairo", code: "EG" },
  { name: "Kampala", code: "UG" },
  { name: "Addis Ababa", code: "ET" },
  { name: "Tunis", code: "TN" },
  { name: "Lusaka", code: "ZM" },
  { name: "Maputo", code: "MZ" },
  { name: "Harare", code: "ZW" },
  { name: "Gaborone", code: "BW" },
  { name: "Abidjan", code: "CI" },
  { name: "Windhoek", code: "NA" },
];

export const FIRST_HUB_ROW = CITY_HUBS.slice(0, CITY_HUBS.length / 2);
export const SECOND_HUB_ROW = CITY_HUBS.slice(CITY_HUBS.length / 2);

export const HUB_STATS = [
  { value: "1,420+", label: "builders on the radar" },
  { value: "380+", label: "startups mapped" },
  { value: "12", label: "hubs across Africa" },
];
