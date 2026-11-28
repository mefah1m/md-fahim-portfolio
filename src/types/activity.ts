export interface ActivityPost {
  readonly id: string;
  readonly title: string;
  readonly placement: "before-claude" | "after-claude";
  readonly date?: string;
  readonly caption: string;
  readonly learning: string;
  readonly image?: {
    readonly src: string;
    readonly alt: string;
  };
}
