import type { ContactStatus } from "@/types/contact";

export interface FormStatusPanelProps {
  readonly status: ContactStatus;
  readonly message: string;
  readonly onDismiss: () => void;
}

export function FormStatusPanel({
  status,
  message,
  onDismiss,
}: FormStatusPanelProps): React.ReactElement | null {
  if (status !== "success" && status !== "error") return null;
  const hasError = status === "error";

  return (
    <div
      id="contact-status"
      tabIndex={-1}
      role={hasError ? "alert" : "status"}
      className={`mb-6 rounded-md border p-4 text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
        hasError ? "border-error bg-surface" : "border-accent bg-surface-2"
      }`}
    >
      <p className="font-sans text-base">{message}</p>
      <button
        type="button"
        className="mt-4 min-h-11 rounded-md border border-border-control px-4 font-mono text-label text-text hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        onClick={onDismiss}
      >
        {hasError ? "Dismiss" : "Send another"}
      </button>
    </div>
  );
}
