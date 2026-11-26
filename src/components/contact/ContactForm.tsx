"use client";

import { useState } from "react";

import { CONTACT_LIMITS, FORMSPREE_FORM_ID } from "@/constants/contact";
import { validateContactForm } from "@/lib/contactValidation";
import type { ContactErrors, ContactFormValues, ContactStatus } from "@/types/contact";

import { CharacterCounter } from "./CharacterCounter";
import { FormField } from "./FormField";
import { FormStatusPanel } from "./FormStatusPanel";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm(): React.ReactElement {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (field: keyof ContactFormValues, value: string): void => {
    setValues((current) => ({ ...current, [field]: value }));
    if (field !== "website") {
      setErrors((current) => {
        const nextErrors = { ...current };
        delete nextErrors[field];
        return nextErrors;
      });
    }
    if (status === "error" || status === "success") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    const firstInvalidField = (
      ["name", "email", "subject", "message"] as const
    ).find((field) => nextErrors[field]);

    if (Object.values(nextErrors).some(Boolean)) {
      setStatus("idle");
      setStatusMessage("");
      window.setTimeout(
        () =>
          document
            .getElementById(firstInvalidField ?? "contact-error-summary")
            ?.focus(),
        0,
      );
      return;
    }

    if (values.website.trim()) return;

    const formId = FORMSPREE_FORM_ID;
    if (!formId || !/^[a-z0-9]+$/i.test(formId)) {
      setStatus("error");
      setStatusMessage(
        "The contact form is not connected yet. Please use the email address on this page.",
      );
      window.setTimeout(() => document.getElementById("contact-status")?.focus(), 0);
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim() || `Portfolio message from ${values.name.trim()}`,
          message: values.message.trim(),
          _gotcha: values.website.trim(),
        }),
      });

      if (!response.ok) {
        setStatus("error");
        setStatusMessage(
          "Formspree could not accept your message. Please try again or use the email address on this page.",
        );
        window.setTimeout(() => document.getElementById("contact-status")?.focus(), 0);
        return;
      }

      setStatus("success");
      setStatusMessage("Your message was sent. I’ll reply within 2 days.");
      setValues(INITIAL_VALUES);
      setErrors({});
      window.setTimeout(() => document.getElementById("contact-status")?.focus(), 0);
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      console.error("Contact form could not reach Formspree.", error);
      setStatus("error");
      setStatusMessage(
        "Could not reach the email service. Please try again or use the email address on this page.",
      );
      window.setTimeout(() => document.getElementById("contact-status")?.focus(), 0);
    }
  };

  const handleDismissStatus = (): void => {
    setStatus("idle");
    window.setTimeout(() => document.getElementById("name")?.focus(), 0);
  };

  return (
    <form id="form" noValidate onSubmit={handleSubmit} className="min-w-0">
      <FormStatusPanel
        message={statusMessage}
        status={status}
        onDismiss={handleDismissStatus}
      />
      {Object.values(errors).some(Boolean) && (
        <div
          id="contact-error-summary"
          tabIndex={-1}
          role="alert"
          className="mb-6 rounded-md border border-error bg-surface p-4 text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <p className="font-sans text-base">Please fix the highlighted fields.</p>
          <ul className="mt-2 list-disc pl-5 font-sans text-small">
            {Object.entries(errors).map(([field, error]) => (
              <li key={field}>
                <a className="text-error underline underline-offset-4" href={`#${field}`}>
                  {error}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="space-y-6">
        <FormField
          id="name"
          name="name"
          label="Your name"
          value={values.name}
          autoComplete="name"
          error={errors.name}
          required
          onChange={(event) => handleChange("name", event.target.value)}
        />
        <FormField
          id="email"
          name="email"
          label="Your email"
          hint="I only use this to reply."
          type="email"
          inputMode="email"
          value={values.email}
          autoComplete="email"
          error={errors.email}
          required
          onChange={(event) => handleChange("email", event.target.value)}
        />
        <FormField
          id="subject"
          name="subject"
          label="Subject"
          maxLength={CONTACT_LIMITS.subjectMax}
          value={values.subject}
          autoComplete="off"
          error={errors.subject}
          onChange={(event) => handleChange("subject", event.target.value)}
        />
        <div>
          <FormField
            as="textarea"
            id="message"
            name="message"
            label="Message"
            hint="What do you need? A few sentences is plenty."
            rows={6}
            maxLength={CONTACT_LIMITS.messageMax}
            value={values.message}
            error={errors.message}
            aria-describedby="message-counter"
            required
            onChange={(event) => handleChange("message", event.target.value)}
          />
          <CharacterCounter value={values.message} />
        </div>
        <input
          name="_gotcha"
          value={values.website}
          onChange={(event) => handleChange("website", event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-full h-px w-px overflow-hidden"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        aria-busy={status === "sending"}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-accent px-5 font-mono text-label font-semibold text-on-accent hover:bg-surface-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      <p className="mt-4 font-sans text-small text-text-muted">
        Messages are delivered through Formspree. I use your details only to
        respond.
      </p>
    </form>
  );
}
