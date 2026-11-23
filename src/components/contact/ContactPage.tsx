import { Container } from "@/components/layout";
import { CopyEmailButton } from "@/components/layout/CopyEmailButton";
import { CONTACT_EMAIL_PARTS, CONTACT_SOCIAL_LINKS } from "@/constants/contact";

import { ContactForm } from "./ContactForm";

export function ContactPage(): React.ReactElement {
  return (
    <>
      <section id="header" aria-labelledby="contact-title" className="py-12 sm:py-16 lg:py-24">
        <Container>
          <p className="mb-4 font-mono text-label text-accent" aria-hidden="true">~/contact$</p>
          <h1 id="contact-title" className="font-mono text-3xl font-bold leading-tight text-text sm:text-4xl">Contact</h1>
          <p className="mt-4 max-w-2xl font-sans text-lg leading-relaxed text-text">
            Got a role, a project, or a question? Send a short message. I reply within 2 days.
          </p>
        </Container>
      </section>
      <Container className="grid gap-12 pb-12 sm:pb-16 lg:grid-cols-5 lg:gap-16 lg:pb-24">
        <section className="lg:col-span-3" aria-labelledby="form-title">
          <h2 id="form-title" className="sr-only">Send a message</h2>
          <ContactForm />
        </section>
        <aside className="space-y-10 lg:col-span-2">
          <section id="direct" aria-labelledby="direct-title">
            <h2 id="direct-title" className="font-mono text-xl font-semibold text-text">$ cat contact.txt</h2>
            <dl className="mt-5 space-y-4 font-sans text-base">
              <div>
                <dt className="text-text-muted">Email</dt>
                <dd className="mt-2"><CopyEmailButton emailParts={CONTACT_EMAIL_PARTS} /></dd>
              </div>
              {CONTACT_SOCIAL_LINKS.map((link) => (
                <div key={link.href}>
                  <dt className="sr-only">{link.label}</dt>
                  <dd>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                      {link.label} ↗<span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="work-with-me" aria-labelledby="work-title" className="rounded-lg border border-border bg-surface p-5">
            <h2 id="work-title" className="font-mono text-xl font-semibold text-text">$ ./work-with-me</h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-text-muted">
              I build web apps, learn in small steps, and keep communication clear.
            </p>
          </section>
        </aside>
      </Container>
    </>
  );
}
