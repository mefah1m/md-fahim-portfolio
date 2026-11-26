import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout";

import { HeroTerminal } from "./HeroTerminal";

export function Hero(): React.ReactElement {
  return (
    <section
      id="hero"
      className="hero-grid relative isolate overflow-hidden border-b border-border py-14 sm:py-18 lg:min-h-[680px] lg:py-24"
      aria-labelledby="hero-title"
    >
      <Container>
        <div className="mb-8 flex items-center justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">
          <span>System / Portfolio / 001</span>
          <span className="flex items-center gap-2 text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            available
          </span>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,.7fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="mb-5 font-mono text-label text-accent">
              $ developer --init
            </p>
            <h1
              id="hero-title"
              className="max-w-4xl font-mono text-[clamp(3.25rem,9vw,7.5rem)] font-bold leading-[0.78] tracking-[-0.08em] text-text"
            >
              FAHIM<span className="text-accent">.</span>
            </h1>
            <p className="mt-7 max-w-xl font-mono text-lg leading-relaxed text-text sm:text-xl">
              Full Stack Developer
              <span className="block text-text-muted">in training / Auckland, NZ</span>
            </p>

            <div className="mt-8 max-w-3xl">
              <HeroTerminal />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/projects">View projects</Button>
              <Button href="/resume" variant="secondary">
                View experience
              </Button>
              <Button href="/contact" variant="link">
                Start a conversation <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </div>

          <aside
            className="relative aspect-square w-full max-w-[300px] justify-self-center overflow-hidden border border-border bg-surface shadow-[12px_12px_0_var(--color-border)] sm:max-w-[340px] lg:max-w-[360px] lg:justify-self-end"
            aria-label="Developer profile"
          >
            <Image
              src="/images/fahim-profile.png"
              alt="Fahim seated in a white suit"
              fill
              sizes="(max-width: 1024px) calc(100vw - 3rem), 500px"
              className="object-contain"
              unoptimized
              priority
            />
          </aside>
        </div>
      </Container>
    </section>
  );
}
