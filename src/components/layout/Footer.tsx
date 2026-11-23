import { PRIMARY_NAVIGATION } from "@/constants/navigation";
import { CONTACT_EMAIL_PARTS, CONTACT_SOCIAL_LINKS } from "@/constants/contact";
import type { EmailParts, NavigationItem, SocialLink } from "@/types/navigation";
import Link from "next/link";

import { Container } from "./Container";
import { CopyEmailButton } from "./CopyEmailButton";

export interface FooterProps {
  readonly navigationItems?: readonly NavigationItem[];
  readonly socialLinks?: readonly SocialLink[];
  readonly legalLinks?: readonly NavigationItem[];
  readonly emailParts?: EmailParts;
  readonly year?: number;
}

export function Footer({
  navigationItems = PRIMARY_NAVIGATION,
  socialLinks = CONTACT_SOCIAL_LINKS,
  legalLinks = [{ href: "/privacy", label: "Privacy" }],
  emailParts = CONTACT_EMAIL_PARTS,
  year = new Date().getFullYear(),
}: FooterProps): React.ReactElement {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <nav aria-label="Footer navigation">
          <FooterGroup heading="Explore">
            <ul className="space-y-2">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    className="inline-flex min-h-11 items-center font-sans text-body text-text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterGroup>
        </nav>

        <FooterGroup heading="Connect">
          <ul className="space-y-2">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="inline-flex min-h-11 items-center font-sans text-body text-text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            ))}
            {emailParts ? (
              <li>
                <CopyEmailButton emailParts={emailParts} />
              </li>
            ) : null}
          </ul>
        </FooterGroup>

        <FooterGroup heading="Legal">
          <ul className="space-y-2">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  className="inline-flex min-h-11 items-center font-sans text-body text-text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterGroup>

        <FooterGroup heading="Small print">
          <p className="font-sans text-body text-text-muted">
            © {year} Fahim. Built with care.
          </p>
        </FooterGroup>
      </Container>
    </footer>
  );
}

interface FooterGroupProps {
  readonly heading: string;
  readonly children: React.ReactNode;
}

function FooterGroup({
  heading,
  children,
}: FooterGroupProps): React.ReactElement {
  return (
    <section>
      <h2 className="mb-4 font-mono text-label font-semibold text-text">
        {heading}
      </h2>
      {children}
    </section>
  );
}
