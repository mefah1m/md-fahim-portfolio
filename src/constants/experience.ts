import type { TimelineEntry } from "@/types/timeline";

export const EXPERIENCE_ENTRIES: readonly TimelineEntry[] = [
  {
    id: "costco-sales-advisor",
    role: "Sales Advisor",
    organisation: "Costco Wholesale, Westgate",
    start: "2026-01",
    displayDate: "2026 – Present",
    highlights: [
      "Presents products to customers daily.",
      "Explains features in plain language.",
    ],
  },
] as const;
