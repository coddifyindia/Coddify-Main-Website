import type { Metadata } from "next";
import { LegalArticle } from "@/components/sections/LegalArticle";
import { privacyPage } from "@/content/legal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: privacyPage.metaTitle,
  description: privacyPage.metaDescription,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: privacyPage.metaTitle,
    description: privacyPage.metaDescription,
    url: "/privacy",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function PrivacyPage() {
  return <LegalArticle page={privacyPage} />;
}
