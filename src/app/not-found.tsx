import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata } from "@/config/seoMetadata";

export const metadata: Metadata = createPageMetadata({
  title: "Page not found | Fahim",
  description: "The page you requested could not be found.",
  path: "/404",
  noIndex: true,
});

export default function NotFound(): React.ReactElement {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Page not found | Fahim",
          description: "The page you requested could not be found.",
        }}
      />
      <section aria-labelledby="not-found-title" className="py-16 sm:py-24">
        <Container>
          <p className="font-mono text-label text-accent" aria-hidden="true">~/404$</p>
          <h1 id="not-found-title" className="mt-4 font-mono text-3xl font-bold text-text">
            Page not found
          </h1>
          <p className="mt-4 font-sans text-base text-text-muted">
            The command did not find the page you requested.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-11 items-center rounded-md border border-border-control px-5 font-mono text-label text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Return home
          </Link>
        </Container>
      </section>
    </>
  );
}
