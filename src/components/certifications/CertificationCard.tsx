import Image from "next/image";

import type { Certification } from "@/types/certification";
import { formatDate } from "@/utils/formatDate";

export interface CertificationCardProps {
  readonly certification: Certification;
  readonly activityPost?: boolean;
  readonly priority?: boolean;
}

export function CertificationCard({
  certification,
  activityPost = false,
  priority = false,
}: CertificationCardProps): React.ReactElement {
  return (
    <article
      className="h-full border border-border bg-surface p-5 sm:p-6"
      aria-labelledby={`certification-${certification.id}`}
    >
      {activityPost ? (
        <p className="mb-3 font-mono text-small uppercase tracking-[0.14em] text-accent">
          Certification
        </p>
      ) : null}
      <h2
        id={`certification-${certification.id}`}
        className="font-mono text-lg font-semibold text-text"
      >
        {certification.title}
      </h2>
      <p className="mt-2 text-base text-text-muted">{certification.issuer}</p>
      {certification.issuedOn || certification.credentialId ? (
        <dl className="mt-5 space-y-3 border-t border-border pt-4 text-small">
          {certification.issuedOn ? (
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="text-text-muted">Issued</dt>
              <dd className="font-mono text-text">
                <time dateTime={certification.issuedOn}>
                  {formatDate(certification.issuedOn)}
                </time>
              </dd>
            </div>
          ) : null}
          {certification.credentialId ? (
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="text-text-muted">Credential ID</dt>
              <dd className="break-all font-mono text-text">{certification.credentialId}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}
      {certification.image ? (
        <figure className="relative mt-5 aspect-[16/10] overflow-hidden border border-border bg-bg">
          <Image
            src={certification.image.src}
            alt={certification.image.alt}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-2"
          />
        </figure>
      ) : null}
      {certification.credentialUrl ? (
        <a
          className="mt-5 inline-flex min-h-11 items-center font-mono text-label text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          href={certification.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Verify credential <span aria-hidden="true" className="ml-2">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
    </article>
  );
}
