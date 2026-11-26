import type { Metadata } from "next";

import { ProjectsPage } from "@/components/projects/ProjectsPage";
import { StructuredData } from "@/components/seo/StructuredData";
import { SITE_URL } from "@/config/site";
import { createPageMetadata } from "@/config/seoMetadata";
import { PROJECTS } from "@/constants/projects";

const PROJECTS_TITLE = "Projects | Fahim, Full Stack Developer";
const PROJECTS_DESCRIPTION =
  "Explore Fahim's web development, database, networking, and testing work as an Auckland IT student.";

interface ProjectsMetadataParams {
  readonly searchParams: Promise<{ readonly type?: string; readonly tag?: string }>;
}

export async function generateMetadata({
  searchParams,
}: ProjectsMetadataParams): Promise<Metadata> {
  const params = await searchParams;

  return createPageMetadata({
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    path: "/projects",
    noIndex: Boolean(params.type || params.tag),
  });
}

export default async function ProjectsRoute({
  searchParams,
}: ProjectsMetadataParams): Promise<React.ReactElement> {
  const params = await searchParams;
  const tags = [...new Set(PROJECTS.flatMap((project) => project.techTags))].sort();
  const initialTag =
    tags.find((tag) => tag.toLowerCase().replaceAll(" ", "-") === params.tag) ?? "all";
  const initialType =
    params.type === "personal" || params.type === "university" || params.type === "client"
      ? params.type
      : "all";

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: PROJECTS_TITLE,
          description: PROJECTS_DESCRIPTION,
          url: `${SITE_URL}/projects`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: PROJECTS.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `${SITE_URL}/projects/${project.slug}`,
              name: project.title,
            })),
          },
        }}
      />
      <ProjectsPage
        projects={PROJECTS}
        initialType={initialType}
        initialTag={initialTag}
        tags={tags}
      />
    </>
  );
}
