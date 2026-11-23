import type { ContactStatus } from "@/types/contact";

export interface FormStatusPanelProps {
  readonly status: ContactStatus;
  readonly onSendAnother: () => void;
}

export function FormStatusPanel({
  status,
  onSendAnother,
}: FormStatusPanelProps): React.ReactElement | null {
  if (status !== "success") return null;

  return (
    <div
      id="contact-status"
      tabIndex={-1}
      role="status"
      className="mb-6 rounded-md border border-accent bg-surface-2 p-4 text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      <p className="font-sans text-base">
        Message ready. Sending will be enabled when an endpoint is connected.
      </p>
      <button
        type="button"
        className="mt-4 min-h-11 rounded-md border border-border-control px-4 font-mono text-label text-text hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        onClick={onSendAnother}
      >
        Send another
      </button>
    </div>
  );
}
