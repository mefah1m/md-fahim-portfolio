import type { SkillGroup } from "@/types/skills";

export const HOME_SKILL_GROUPS: readonly SkillGroup[] = [
  {
    name: "Frontend",
    skills: [
      { name: "HTML", level: "Comfortable" },
      { name: "JavaScript", level: "Comfortable" },
      { name: "React", level: "Learning" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: "Learning" },
      { name: "REST APIs", level: "Learning" },
    ],
  },
  {
    name: "Databases",
    skills: [
      { name: "MySQL", level: "Comfortable" },
      { name: "PostgreSQL", level: "Learning" },
    ],
  },
  {
    name: "AI and automation",
    skills: [{ name: "LLM APIs", level: "Learning" }],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", level: "Comfortable" },
      { name: "GitHub", level: "Comfortable" },
    ],
  },
] as const;
