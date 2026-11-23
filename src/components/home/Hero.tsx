import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout";

import { HeroTerminal } from "./HeroTerminal";

export function Hero(): React.ReactElement {
  return (
    <section
      id="hero"
      className="border-b border-border bg-bg py-12 sm:py-16 lg:py-24"
      aria-labelledby="hero-title"
    >
      <Container className="flex flex-col items-start gap-8">
        <div className="max-w-3xl">
          <h1
            id="hero-title"
            className="font-mono text-4xl font-bold leading-tight text-text sm:text-5xl lg:text-6xl"
          >
            Fahim
          </h1>
          <p className="mt-3 font-mono text-xl leading-tight text-accent sm:text-2xl">
            Full Stack Developer in training
          </p>
        </div>

        <HeroTerminal />

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Button href="/projects">View projects</Button>
          <Button href="/Fahim_CV.pdf" variant="secondary" download>
            Download CV
          </Button>
          <Button href="/contact" variant="link">
            Contact <span aria-hidden="true">→</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
