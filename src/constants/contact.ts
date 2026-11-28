import type { EmailParts, SocialLink } from "@/types/navigation";

export const FORMSPREE_FORM_ID =
  process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim() || "xqpqnozl";

export const CONTACT_EMAIL_PARTS: EmailParts = {
  local: "fahimnz2005",
  domain: "gmail.com",
};

export const CONTACT_SOCIAL_LINKS: readonly SocialLink[] = [
  { href: "https://www.linkedin.com/in/mdfah1m", label: "LinkedIn" },
  { href: "https://github.com/mefah1m", label: "GitHub" },
];

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  subjectMax: 120,
  messageMin: 20,
  messageMax: 2000,
} as const;
