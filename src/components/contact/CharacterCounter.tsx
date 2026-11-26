import { CONTACT_LIMITS } from "@/constants/contact";

export interface CharacterCounterProps {
  readonly value: string;
}

export function CharacterCounter({ value }: CharacterCounterProps): React.ReactElement {
  const count = value.trim().length;
  const isOverLimit = count > CONTACT_LIMITS.messageMax;

  return (
    <p
      id="message-counter"
      className={`mt-2 text-right font-mono text-small ${isOverLimit ? "text-error" : "text-text-muted"}`}
      aria-live={count >= CONTACT_LIMITS.messageMax * 0.9 ? "polite" : "off"}
    >
      {count} / {CONTACT_LIMITS.messageMax}
    </p>
  );
}
