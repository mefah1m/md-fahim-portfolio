import { Container } from "@/components/layout";
import type { Project } from "@/types/projects";

import { ProjectsExplorer } from "./ProjectsExplorer";

export interface ProjectsPageProps {
  readonly projects: readonly Project[];
  readonly initialType: "all" | "personal" | "university" | "client";
  readonly initialTag: string;
  readonly tags: readonly string[];
}

export function ProjectsPage({
  projects,
  initialType,
  initialTag,
  tags,
}: ProjectsPageProps): React.ReactElement {
  return (
    <>
      <section id="header" className="py-12 sm:py-16 lg:py-24" aria-labelledby="projects-title">
        <Container>
          <p className="mb-4 font-mono text-label text-accent" aria-hidden="true">
            ~/projects$
          </p>
          <h1 id="projects-title" className="font-mono text-3xl font-bold leading-tight text-text sm:text-4xl">
            Projects
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-lg leading-relaxed text-text">
            Real builds, with the thinking behind them.
          </p>
          <p className="mt-3 font-sans text-base leading-relaxed text-text-muted">
            Each project is labelled: personal, university, or client.
          </p>
        </Container>
      </section>
      <ProjectsExplorer
        projects={projects}
        initialType={initialType}
        initialTag={initialTag}
        tags={tags}
      />
      <section id="cta" className="border-t border-border bg-surface py-12 sm:py-16" aria-labelledby="cta-title">
        <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="cta-title" className="font-mono text-2xl font-semibold text-text">
            Got a project in mind?
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 font-mono text-label font-semibold text-on-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
              Contact
            </a>
            <a href="/resume" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-control px-5 font-mono text-label font-semibold text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
              See experience
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
