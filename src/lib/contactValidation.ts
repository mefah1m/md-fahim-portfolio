import { CONTACT_LIMITS } from "@/constants/contact";
import type { ContactErrors, ContactFormValues } from "@/types/contact";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "Enter your name.";
  } else if (name.length < CONTACT_LIMITS.nameMin) {
    errors.name = "Your name must be at least 2 characters.";
  } else if (name.length > CONTACT_LIMITS.nameMax) {
    errors.name = "Your name must be 80 characters or fewer.";
  }

  if (!email) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (subject.length > CONTACT_LIMITS.subjectMax) {
    errors.subject = "Subject must be 120 characters or fewer.";
  }

  if (!message) {
    errors.message = "Enter a message.";
  } else if (message.length < CONTACT_LIMITS.messageMin) {
    errors.message = "Your message must be at least 20 characters.";
  } else if (message.length > CONTACT_LIMITS.messageMax) {
    errors.message = "Your message must be 2000 characters or fewer.";
  }

  return errors;
}
