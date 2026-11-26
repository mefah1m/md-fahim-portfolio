export interface NavigationItem {
  readonly href: string;
  readonly label: string;
}

export interface SocialLink {
  readonly href: string;
  readonly label: string;
}

export interface EmailParts {
  readonly local: string;
  readonly domain: string;
}
