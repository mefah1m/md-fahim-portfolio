export interface TimelineEntry {
  readonly id: string;
  readonly role: string;
  readonly organisation: string;
  readonly start: string;
  readonly end?: string;
  readonly displayDate: string;
  readonly highlights: readonly string[];
}
