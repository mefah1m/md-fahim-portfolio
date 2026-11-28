import { Container } from "@/components/layout";
import type { Certification } from "@/types/certification";

import { CertificationCard } from "./CertificationCard";

export interface CertificationListProps {
  readonly certifications: readonly Certification[];
}

export function CertificationList({
  certifications,
}: CertificationListProps): React.ReactElement {
  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <Container>
        <p className="mb-4 font-mono text-label text-accent">~/certifications$</p>
        <h1 className="font-mono text-3xl font-bold leading-tight text-text sm:text-4xl">
          Certifications
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
          Certificates, credentials, and verification links.
        </p>
        {certifications.length > 0 ? (
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification, index) => (
              <li key={certification.id}>
                <CertificationCard
                  certification={certification}
                  priority={index === 0}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 border border-border bg-surface p-6 sm:p-8">
            <p className="font-mono text-lg font-semibold text-text">
              No certifications yet.
            </p>
            <p className="mt-2 max-w-2xl leading-relaxed text-text-muted">
              When you share a certificate, it can appear here with its issuer,
              credential ID, and verification link if available.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
