import type { Metadata } from "next";

import { Footer, Navbar, ThemeProvider } from "@/components/layout";

import "./globals.css";

export const metadata: Metadata = {
  title: "Fahim | Developer",
  description: "Fahim's personal portfolio website.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
