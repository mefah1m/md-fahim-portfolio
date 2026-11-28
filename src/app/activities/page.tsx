import type { Metadata } from "next";

import { ActivityFeed } from "@/components/activities/ActivityFeed";
import { StructuredData } from "@/components/seo/StructuredData";
import { SITE_URL } from "@/config/site";
import { createPageMetadata } from "@/config/seoMetadata";

const TITLE = "Activities | Fahim, Full Stack Developer";
const DESCRIPTION =
  "Photos and updates from Fahim's learning, work, and certifications.";

export const metadata: Metadata = createPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/activities",
});

export default function ActivitiesPage(): React.ReactElement {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}/activities`,
        }}
      />
      <ActivityFeed />
    </>
  );
}
