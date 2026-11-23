import type { HTMLAttributes } from "react";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  readonly as?: "div" | "section" | "article" | "main";
}

export function Container({
  as: Element = "div",
  className,
  ...props
}: ContainerProps): React.ReactElement {
  return (
    <Element
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className ?? ""}`}
      {...props}
    />
  );
}
