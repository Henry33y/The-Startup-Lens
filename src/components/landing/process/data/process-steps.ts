export interface ProcessStep {
  month: string;
  title: string;
  note: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    month: "Jan",
    title: "Idea",
    note: "First hypothesis documented",
  },
  {
    month: "Mar",
    title: "First prototype",
    note: "Scrappy hardware test on farm",
  },
  {
    month: "Jun",
    title: "First users",
    note: "10 pilot solar installations",
  },
  {
    month: "Sep",
    title: "MVP",
    note: "First recurring payment collected",
  },
  {
    month: "Now",
    title: "Building...",
    note: "Scaling across Ashanti region",
  },
];
