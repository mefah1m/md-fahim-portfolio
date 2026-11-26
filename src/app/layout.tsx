import type { Metadata } from "next";

import { Footer, Navbar, ThemeProvider } from "@/components/layout";
import { PageTransition } from "@/components/motion/PageTransition";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_TITLE, SITE_URL } from "@/config/site";
import { PERSON_STRUCTURED_DATA } from "@/constants/seo";
import { StructuredData } from "@/components/seo/StructuredData";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s",
  },
  description:
    "Fahim is an Auckland IT student building full stack web apps while training for a developer role.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_NZ",
    title: SITE_TITLE,
    description:
      "Fahim is an Auckland IT student building full stack web apps while training for a developer role.",
    url: SITE_URL,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Fahim, Full Stack Developer in Training",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "Fahim is an Auckland IT student building full stack web apps while training for a developer role.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NZ" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <StructuredData data={PERSON_STRUCTURED_DATA} />
        </ThemeProvider>
      </body>
    </html>
  );
}
