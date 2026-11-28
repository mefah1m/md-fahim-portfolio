export interface Certification {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly issuedOn?: string;
  readonly credentialId?: string;
  readonly credentialUrl?: string;
  readonly image?: {
    readonly src: string;
    readonly alt: string;
  };
}
