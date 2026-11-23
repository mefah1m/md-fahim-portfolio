import { Container } from "@/components/layout";
import { EXPERIENCE_ENTRIES } from "@/constants/experience";

import { Timeline } from "./Timeline";

export function Experience(): React.ReactElement {
  return (
    <section
      id="experience"
      className="border-b border-border bg-bg py-12 sm:py-16 lg:py-24"
      aria-labelledby="experience-title"
    >
      <Container>
        <p className="mb-4 font-mono text-label text-accent" aria-hidden="true">
          ~/resume/experience$
        </p>
        <h1
          id="experience-title"
          className="font-mono text-3xl font-bold leading-tight text-text sm:text-4xl"
        >
          Experience
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-text-muted">
          Selected experience that shows how I communicate, work with people,
          and stay reliable under pressure.
        </p>
        <div className="mt-10 max-w-4xl">
          <Timeline entries={EXPERIENCE_ENTRIES} />
        </div>
      </Container>
    </section>
  );
}
