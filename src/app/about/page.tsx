import type { Metadata } from "next";

import { About } from "@/components/about/About";
import { StructuredData } from "@/components/seo/StructuredData";
import { SITE_URL } from "@/config/site";
import { createPageMetadata } from "@/config/seoMetadata";
import { PERSON_STRUCTURED_DATA } from "@/constants/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About | Fahim, IT Student and Web Developer",
  description:
    "Learn about Fahim: an Auckland IT student building full stack web apps with AI. Story, skills, and how he works.",
  path: "/about",
});

export default function AboutPage(): React.ReactElement {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Fahim",
          url: `${SITE_URL}/about`,
          inLanguage: "en-NZ",
          about: PERSON_STRUCTURED_DATA,
        }}
      />
      <About />
    </>
  );
}
