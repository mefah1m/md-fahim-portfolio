import { SITE_NAME, SITE_TITLE, SITE_URL, SOCIAL_URLS } from "@/config/site";

export const PERSON_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  jobTitle: "Full Stack Developer in Training",
  url: SITE_URL,
  sameAs: SOCIAL_URLS,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Auckland",
    addressCountry: "NZ",
  },
  knowsAbout: [
    "Full stack web development",
    "React",
    "TypeScript",
    "MySQL",
    "Software testing",
  ],
} as const;

export const WEBSITE_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_TITLE,
  url: SITE_URL,
  inLanguage: "en-NZ",
  publisher: {
    "@type": "Person",
    name: SITE_NAME,
    url: SITE_URL,
  },
} as const;
