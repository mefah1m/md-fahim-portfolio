import Link from "next/link";

import { cn } from "@/utils/cn";

export interface ButtonProps {
  readonly children: React.ReactNode;
  readonly href: string;
  readonly variant?: "primary" | "secondary" | "link";
  readonly download?: boolean;
}

const VARIANT_CLASSES = {
  primary:
    "bg-accent text-on-accent hover:bg-surface-2 hover:text-accent hover:border-accent",
  secondary:
    "border border-border-control text-text hover:border-accent hover:text-accent",
  link: "px-0 text-accent underline decoration-transparent hover:decoration-accent",
} as const;

export function Button({
  children,
  href,
  variant = "primary",
  download = false,
}: ButtonProps): React.ReactElement {
  const className = cn(
    "motion-colour inline-flex min-h-11 items-center justify-center rounded-md px-5 font-mono text-label font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    VARIANT_CLASSES[variant],
  );

  if (download) {
    return (
      <a className={className} href={href} download>
        {children}
      </a>
    );
  }

  return <Link className={className} href={href}>{children}</Link>;
}
