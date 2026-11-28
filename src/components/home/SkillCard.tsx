import type { SkillGroup } from "@/types/skills";

import { SkillIcon } from "@/components/ui/SkillIcon";

export interface SkillCardProps {
  readonly group: SkillGroup;
}

export function SkillCard({ group }: SkillCardProps): React.ReactElement {
  return (
    <article
      tabIndex={0}
      className="skill-card motion-opacity group relative min-h-52 min-w-0 overflow-hidden border border-border bg-bg p-5 outline-none transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-accent focus-visible:-translate-y-1 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      aria-labelledby={`${group.name}-skills-title`}
    >
      <span className="absolute right-4 top-3 font-mono text-[64px] font-bold leading-none text-border/40" aria-hidden="true">
        /
      </span>
      <h3
        id={`${group.name}-skills-title`}
        className="relative font-mono text-lg font-semibold text-text"
      >
        {group.name}
      </h3>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.name} skills`}>
        {group.skills.map((skill) => (
          <li
            key={skill.name}
            aria-label={`${skill.name}, ${skill.level}`}
            className="flex items-center gap-2 rounded-sm border border-border-control px-2 py-2 font-mono text-label text-text"
          >
            <SkillIcon name={skill.name} />
            <span>{skill.name}</span>
            <span className="ml-auto text-accent">{skill.level}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
