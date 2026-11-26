"use client";

import { useEffect, useRef, useState } from "react";

interface HeroLine {
  readonly command: string;
  readonly text: string;
}

interface TypedHeroLinesProps {
  readonly lines: readonly HeroLine[];
}

export function TypedHeroLines({
  lines,
}: TypedHeroLinesProps): React.ReactElement {
  const [visibleLineCount, setVisibleLineCount] = useState(lines.length);
  const [isAnimating, setIsAnimating] = useState(false);
  const hasSkippedRef = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      return;
    }

    const timers: number[] = [];
    const startTimer = window.setTimeout(() => {
      setIsAnimating(true);
      setVisibleLineCount(0);

      const animationDuration = Number.parseFloat(
        window
          .getComputedStyle(document.documentElement)
          .getPropertyValue("--motion-hero"),
      );
      const interval = animationDuration / lines.length;
      lines.forEach((_, index) => {
        timers.push(
          window.setTimeout(() => {
            if (!hasSkippedRef.current) {
              setVisibleLineCount(index + 1);
              if (index === lines.length - 1) {
                setIsAnimating(false);
              }
            }
          }, interval * (index + 1)),
        );
      });
    }, 0);

    const skip = (): void => {
      hasSkippedRef.current = true;
      setIsAnimating(false);
      setVisibleLineCount(lines.length);
    };

    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });

    return () => {
      window.clearTimeout(startTimer);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [lines]);

  const skipAnimation = (): void => {
    hasSkippedRef.current = true;
    setIsAnimating(false);
    setVisibleLineCount(lines.length);
  };

  return (
    <div className="relative min-h-56">
      <div className="sr-only">
        {lines.map((line) => `${line.command} ${line.text}`).join(". ")}
      </div>
      <div aria-hidden="true">
        {lines.map((line, index) => (
          <p
            className={`motion-opacity flex min-h-12 flex-wrap items-baseline gap-x-3 ${
              index < visibleLineCount ? "opacity-100" : "opacity-0"
            }`}
            key={line.command}
          >
            <span className="text-accent">&gt;</span>
            <span className="text-accent">{line.command}</span>
            <span className="text-text">{line.text}</span>
          </p>
        ))}
        <span className="hero-cursor mt-2 inline-block h-5 w-3 bg-accent" />
      </div>
      {isAnimating ? (
        <button
          type="button"
          className="motion-colour absolute bottom-0 right-0 min-h-11 rounded-md border border-border-control px-3 font-mono text-label text-text-muted hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          onClick={skipAnimation}
        >
          Skip intro
        </button>
      ) : null}
    </div>
  );
}
