import type { TimelineEntry } from "@/types/timeline";

import { TimelineItem } from "./TimelineItem";

export interface TimelineProps {
  readonly entries: readonly TimelineEntry[];
}

export function Timeline({ entries }: TimelineProps): React.ReactElement | null {
  if (entries.length === 0) {
    return null;
  }

  return (
    <ol
      className="relative space-y-6 border-l border-border py-2"
      aria-label="Experience timeline"
    >
      {entries.map((entry) => (
        <TimelineItem key={entry.id} entry={entry} />
      ))}
    </ol>
  );
}
