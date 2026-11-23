"use client";

import { useState } from "react";

import type { EmailParts } from "@/types/navigation";

interface CopyEmailButtonProps {
  readonly emailParts: EmailParts;
}

export function CopyEmailButton({
  emailParts,
}: CopyEmailButtonProps): React.ReactElement {
  const [status, setStatus] = useState("Copy email");

  const handleCopy = async (): Promise<void> => {
    const email = `${emailParts.local}@${emailParts.domain}`;

    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Copy unavailable");
    }
  };

  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center rounded-md border border-border-control px-3 font-mono text-label text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      onClick={handleCopy}
      aria-describedby="copy-email-status"
    >
      {status}
      <span id="copy-email-status" className="sr-only" aria-live="polite">
        {status}
      </span>
    </button>
  );
}
