export type SkillLevel = "Learning" | "Comfortable" | "Strong";

export interface Skill {
  readonly name: string;
  readonly level: SkillLevel;
}

export interface SkillGroup {
  readonly name: string;
  readonly skills: readonly Skill[];
}
