import type { Metadata } from "next";
import { LegalArticle } from "@/components/sections/LegalArticle";
import { termsPage } from "@/content/legal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: termsPage.metaTitle,
  description: termsPage.metaDescription,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: termsPage.metaTitle,
    description: termsPage.metaDescription,
    url: "/terms",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function TermsPage() {
  return <LegalArticle page={termsPage} />;
}
