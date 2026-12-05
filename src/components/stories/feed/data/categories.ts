export type FilterCategory = "all" | "founder" | "startup" | "insight" | "ecosystem";

export interface CategoryTab {
  id: FilterCategory;
  label: string;
}

export const CATEGORY_TABS: CategoryTab[] = [
  { id: "all", label: "ALL" },
  { id: "founder", label: "FOUNDER STORIES" },
  { id: "startup", label: "STARTUPS" },
  { id: "insight", label: "INSIGHTS" },
  { id: "ecosystem", label: "ECOSYSTEM" },
];
