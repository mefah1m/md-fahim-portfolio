import type { Metadata } from "next";

import { StructuredData } from "@/components/seo/StructuredData";
import { Experience } from "@/components/resume/Experience";
import { SITE_URL } from "@/config/site";
import { createPageMetadata } from "@/config/seoMetadata";
import { PERSON_STRUCTURED_DATA } from "@/constants/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Experience | Fahim, Full Stack Developer in Training",
  description:
    "Selected experience of Fahim, an Auckland IT student building full stack web apps and learning AI.",
  path: "/resume",
});

export default function ExperiencePage(): React.ReactElement {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: "Experience | Fahim",
          url: `${SITE_URL}/resume`,
          mainEntity: PERSON_STRUCTURED_DATA,
        }}
      />
      <Experience />
    </>
  );
}
