export type ProjectType = "personal" | "university" | "client";
export type ProjectStatus = "live" | "in-progress" | "completed" | "archived";

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly type: ProjectType;
  readonly status: ProjectStatus;
  readonly featured: boolean;
  readonly date: string;
  readonly techTags: readonly string[];
}
