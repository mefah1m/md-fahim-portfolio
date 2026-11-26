import type { Project } from "@/types/projects";

import { ProjectCard } from "./ProjectCard";

export interface ProjectGridProps {
  readonly projects: readonly Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps): React.ReactElement {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" aria-label="Projects">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </ul>
  );
}
