import { TypedHeroLines } from "./TypedHeroLines";

const HERO_LINES = [
  {
    command: "whoami",
    text: "Fahim — building web apps, learning to add AI.",
  },
  {
    command: "location",
    text: "Auckland, New Zealand",
  },
  {
    command: "status",
    text: "Open to internships and graduate roles",
  },
] as const;

export function HeroTerminal(): React.ReactElement {
  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex min-h-10 items-center gap-2 border-b border-border bg-surface-2 px-4">
        <span className="flex gap-2" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-error" />
          <span className="h-2 w-2 rounded-full bg-warning" />
          <span className="h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="font-mono text-small text-text-muted">
          fahim@portfolio: ~
        </span>
      </div>
      <div className="p-4 sm:p-6">
        <TypedHeroLines lines={HERO_LINES} />
      </div>
    </div>
  );
}
