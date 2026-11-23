"use client";

import { useTheme } from "@/components/layout/ThemeProvider";

interface ThemeToggleProps {
  readonly showLabel?: boolean;
}

export function ThemeToggle({
  showLabel = false,
}: ThemeToggleProps): React.ReactElement {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border-control px-3 text-label text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} theme`}
    >
      <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
      {showLabel ? <span className="ml-2">Switch theme</span> : null}
    </button>
  );
}
