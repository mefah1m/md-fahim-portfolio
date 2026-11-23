import Link from "next/link";

import type { Project, ProjectStatus, ProjectType } from "@/types/projects";

export interface ProjectCardProps {
  readonly project: Project;
}

const TYPE_LABELS: Record<ProjectType, string> = {
  personal: "Personal",
  university: "University",
  client: "Client",
};

const STATUS_LABELS: Record<ProjectStatus, string> = {
  live: "Live",
  "in-progress": "In progress",
  completed: "Completed",
  archived: "Archived",
};

export function ProjectCard({ project }: ProjectCardProps): React.ReactElement {
  return (
    <li className="min-w-0">
      <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-transform motion-opacity hover:-translate-y-1 hover:border-accent focus-within:-translate-y-1 focus-within:border-accent">
        <div
          className="flex aspect-video items-center justify-center border-b border-border bg-surface-2 p-4 text-center font-mono text-label text-text-muted"
          role="img"
          aria-label={`${project.title} project thumbnail placeholder`}
        >
          <span>{project.title}</span>
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-sm border border-border-control px-2 py-1 font-mono text-label text-accent">
              {TYPE_LABELS[project.type]}
            </span>
            <span className="rounded-sm border border-border-control px-2 py-1 font-mono text-label text-text-muted">
              {STATUS_LABELS[project.status]}
            </span>
          </div>
          <h2 className="mt-4 font-mono text-xl font-semibold leading-tight text-text">
            <Link
              href={`/projects/${project.slug}`}
              className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {project.title}
            </Link>
          </h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-text-muted">
            {project.summary}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
            {project.techTags.slice(0, 5).map((tag) => (
              <li
                key={tag}
                className="rounded-sm border border-border px-2 py-1 font-mono text-label text-text"
              >
                {tag}
              </li>
            ))}
          </ul>
          <Link
            href={`/projects/${project.slug}`}
            className="mt-auto inline-flex min-h-11 items-center pt-6 font-mono text-label text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Read case study <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>
      </article>
    </li>
  );
}
