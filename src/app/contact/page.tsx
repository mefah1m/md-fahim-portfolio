import type { Metadata } from "next";

import { ContactPage } from "@/components/contact/ContactPage";
import { StructuredData } from "@/components/seo/StructuredData";
import { SITE_URL } from "@/config/site";
import { createPageMetadata } from "@/config/seoMetadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact | Fahim, Full Stack Developer in Training",
  description:
    "Contact Fahim, an Auckland IT student. Send a message about a role, internship, or web project.",
  path: "/contact",
});

export default function ContactRoute(): React.ReactElement {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Fahim",
          url: `${SITE_URL}/contact`,
          inLanguage: "en-NZ",
        }}
      />
      <ContactPage />
    </>
  );
}
