import type { Metadata } from "next";

import { CertificationList } from "@/components/certifications/CertificationList";
import { StructuredData } from "@/components/seo/StructuredData";
import { SITE_URL } from "@/config/site";
import { createPageMetadata } from "@/config/seoMetadata";
import { CERTIFICATIONS } from "@/constants/certifications";

const TITLE = "Certifications | Fahim, Full Stack Developer";
const DESCRIPTION =
  "Professional and course certifications earned by Fahim, with credential details and verification links where available.";

export const metadata: Metadata = createPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/certifications",
});

export default function CertificationsPage(): React.ReactElement {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}/certifications`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: CERTIFICATIONS.map((certification, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: certification.title,
            })),
          },
        }}
      />
      <CertificationList certifications={CERTIFICATIONS} />
    </>
  );
}
