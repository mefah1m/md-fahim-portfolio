import type { Metadata } from "next";

import { StructuredData } from "@/components/seo/StructuredData";
import { Hero } from "@/components/home/Hero";
import { Skills } from "@/components/home/Skills";
import { WEBSITE_STRUCTURED_DATA } from "@/constants/seo";
import { createPageMetadata } from "@/config/seoMetadata";

export const metadata: Metadata = createPageMetadata({
  title: "Fahim | Full Stack Developer in Training, Auckland",
  description:
    "Fahim is an Auckland IT student building full stack web apps with AI. See skills, experience, and how to get in touch.",
  path: "/",
});

export default function Home(): React.ReactElement {
  return (
    <>
      <StructuredData data={WEBSITE_STRUCTURED_DATA} />
      <Hero />
      <Skills />
    </>
  );
}
