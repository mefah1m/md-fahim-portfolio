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
    <div className="w-full max-w-3xl overflow-hidden border border-border bg-bg shadow-[8px_8px_0_var(--color-border)]">
      <div className="flex min-h-11 items-center justify-between border-b border-border bg-surface px-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
          terminal session
        </span>
        <span className="flex gap-2" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-error" />
          <span className="h-2 w-2 rounded-full bg-warning" />
          <span className="h-2 w-2 rounded-full bg-accent" />
        </span>
      </div>
      <div className="p-4 sm:p-6">
        <TypedHeroLines lines={HERO_LINES} />
      </div>
    </div>
  );
}
