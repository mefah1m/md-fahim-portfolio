import Link from "next/link";

import { Container } from "@/components/layout";
import { Reveal } from "@/components/motion/Reveal";
import { HOME_SKILL_GROUPS } from "@/constants/skills";
import { MOTION } from "@/constants/motion";
import { SkillCard } from "./SkillCard";

export function Skills(): React.ReactElement {
  return (
    <section
      id="skills"
      className="border-b border-border bg-surface py-16 lg:py-24"
      aria-labelledby="skills-title"
    >
      <Container>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-label text-accent" aria-hidden="true">
              $
            </p>
            <h2
              id="skills-title"
              className="font-mono text-2xl font-semibold leading-tight text-text sm:text-3xl"
            >
              stack
            </h2>
          </div>
          <Link
            href="/about#skills"
            className="inline-flex min-h-11 items-center self-start rounded-md font-mono text-label text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:self-auto"
          >
            See all skills <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>

        <p id="skills-description" className="mb-6 max-w-2xl font-sans text-base leading-relaxed text-text-muted">
          A quick scan of the tools I use and the skills I am building.
        </p>

        <div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          aria-describedby="skills-description"
        >
          {HOME_SKILL_GROUPS.map((group, index) => (
            <Reveal key={group.name} delay={index * MOTION.staggerStep}>
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
