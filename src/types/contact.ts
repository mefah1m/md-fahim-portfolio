export interface ContactFormValues {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
  readonly website: string;
}

export type ContactField = "name" | "email" | "subject" | "message";
export type ContactStatus = "idle" | "sending" | "success" | "error";

export type ContactErrors = Partial<Record<ContactField, string>>;
