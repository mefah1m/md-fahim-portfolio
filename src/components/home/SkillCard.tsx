import type { SkillGroup } from "@/types/skills";

export interface SkillCardProps {
  readonly group: SkillGroup;
}

export function SkillCard({ group }: SkillCardProps): React.ReactElement {
  return (
    <article
      tabIndex={0}
      className="motion-opacity min-w-0 rounded-lg border border-border bg-surface p-4 outline-none transition-colors hover:-translate-y-1 hover:border-accent focus-visible:-translate-y-1 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-5"
      aria-labelledby={`${group.name}-skills-title`}
    >
      <h3
        id={`${group.name}-skills-title`}
        className="font-mono text-lg font-semibold text-text"
      >
        {group.name}
      </h3>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.name} skills`}>
        {group.skills.map((skill) => (
          <li
            key={skill.name}
            aria-label={`${skill.name}, ${skill.level}`}
            className="rounded-sm border border-border-control px-2 py-2 font-mono text-label text-text"
          >
            <span>{skill.name}</span>
            <span className="ml-2 text-accent">{skill.level}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
