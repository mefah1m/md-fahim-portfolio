import type { TimelineEntry } from "@/types/timeline";

export interface TimelineItemProps {
  readonly entry: TimelineEntry;
}

export function TimelineItem({ entry }: TimelineItemProps): React.ReactElement {
  return (
    <li className="relative pl-8 sm:pl-10">
      <span
        className="absolute left-0 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-bg"
        aria-hidden="true"
      />
      <article className="rounded-lg border border-border bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <h2 className="font-mono text-xl font-semibold leading-tight text-text">
              {entry.role}
            </h2>
            <p className="mt-2 font-sans text-base leading-relaxed text-accent">
              {entry.organisation}
            </p>
          </div>
          <time
            dateTime={entry.end ?? entry.start}
            className="shrink-0 font-mono text-label text-text-muted"
          >
            {entry.displayDate}
          </time>
        </div>
        <ul className="mt-4 space-y-2 font-sans text-base leading-relaxed text-text-muted">
          {entry.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span aria-hidden="true" className="text-accent">
                &gt;
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}
