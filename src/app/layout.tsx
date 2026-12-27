import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { VisitCounter } from "@/components/analytics/VisitCounter";
import { site } from "@/content/site";
import "./globals.css";

// DM Sans is the brand typeface (logo + "How we work" deck), used for headings and body.
const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-brand-bg text-foreground">
        {children}
        <VisitCounter />
      </body>
    </html>
  );
}
