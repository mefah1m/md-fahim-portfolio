import Image from "next/image";

import { Container } from "@/components/layout";
import { ACTIVITY_POSTS } from "@/constants/activities";
import { CERTIFICATIONS } from "@/constants/certifications";
import { formatDate } from "@/utils/formatDate";

import { CertificationCard } from "@/components/certifications/CertificationCard";
import { ActivityCaption } from "@/components/activities/ActivityCaption";

type FeedEntry =
  | {
      readonly id: string;
      readonly type: "activity";
      readonly post: (typeof ACTIVITY_POSTS)[number];
    }
  | {
      readonly id: string;
      readonly type: "certification";
      readonly certification: (typeof CERTIFICATIONS)[number];
    };

const ACTIVITY_ENTRIES: readonly FeedEntry[] = ACTIVITY_POSTS.map((post) => ({
  id: `activity-${post.id}`,
  type: "activity" as const,
  post,
}));

const CERTIFICATION_ENTRIES: readonly FeedEntry[] = CERTIFICATIONS.map(
  (certification) => ({
    id: `certification-${certification.id}`,
    type: "certification" as const,
    certification,
  }),
);

const FEED_ENTRIES: readonly FeedEntry[] = [
  ...ACTIVITY_ENTRIES.filter(
    (entry) => entry.type === "activity" && entry.post.placement === "before-claude",
  ),
  ...CERTIFICATION_ENTRIES.filter(
    (entry) =>
      entry.type === "certification" &&
      entry.certification.issuer === "Claude Academy",
  ),
  ...ACTIVITY_ENTRIES.filter(
    (entry) => entry.type === "activity" && entry.post.placement === "after-claude",
  ),
  ...CERTIFICATION_ENTRIES.filter(
    (entry) =>
      entry.type === "certification" &&
      entry.certification.issuer !== "Claude Academy",
  ),
];

function ActivityCard({
  post,
  priority,
}: {
  readonly post: (typeof ACTIVITY_POSTS)[number];
  readonly priority: boolean;
}): React.ReactElement {
  return (
    <article className="group flex h-full flex-col border border-border border-t-2 border-t-accent bg-surface p-5 transition-colors duration-200 hover:border-accent sm:p-6">
      <p className="inline-flex w-fit border border-border bg-surface-2 px-2 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
        Activity
      </p>
      <h2 className="mt-3 font-mono text-xl font-semibold leading-snug tracking-tight text-text">
        {post.title}
      </h2>
      {post.date ? (
        <time
          className="mt-2 block font-mono text-small text-accent"
          dateTime={post.date}
        >
          {formatDate(post.date)}
        </time>
      ) : null}
      {post.image ? (
        <figure className="relative mt-5 aspect-[4/3] overflow-hidden border border-border bg-surface-2">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={
              post.image.fit === "contain"
                ? "object-contain p-2"
                : "object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            }
          />
        </figure>
      ) : null}
      <ActivityCaption id={post.id} caption={post.caption} />
      <aside
        className="mt-auto border-t border-border pt-5"
        aria-label={`Learning from ${post.title}`}
      >
        <div className="border border-border bg-surface-2 p-4">
          <div className="flex items-center gap-3">
            <p className="font-mono text-label font-semibold uppercase tracking-[0.14em] text-accent">
              Learning focus
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
          </div>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Learning topics">
            {post.learning.map((topic) => (
              <li
                key={topic}
                className="border border-border bg-surface px-2.5 py-1.5 font-mono text-xs leading-tight text-text"
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </article>
  );
}

export function ActivityFeed(): React.ReactElement {
  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <Container>
        <p className="mb-4 font-mono text-label text-accent">~/activities$</p>
        <h1 className="font-mono text-3xl font-bold leading-tight text-text sm:text-4xl">
          Activities
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
          Photos and notes from what you are learning and doing. Certification
          posts appear here too.
        </p>
        {FEED_ENTRIES.length > 0 ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEED_ENTRIES.map((entry, index) =>
              entry.type === "certification" ? (
                <CertificationCard
                  key={entry.id}
                  certification={entry.certification}
                  activityPost
                  priority={index === 0}
                />
              ) : (
                <ActivityCard
                  key={entry.id}
                  post={entry.post}
                  priority={index === 0}
                />
              ),
            )}
          </div>
        ) : (
          <div className="mt-10 border border-border bg-surface p-6 sm:p-8">
            <p className="font-mono text-lg font-semibold text-text">
              No activity posts yet.
            </p>
            <p className="mt-2 max-w-2xl leading-relaxed text-text-muted">
              When you share photos and captions, they can be added here.
              Certifications will also appear in this feed automatically.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
