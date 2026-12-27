import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WorksGrid } from "@/components/sections/WorksGrid";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";
import { worksPage } from "@/content/works";

export const metadata: Metadata = {
  title: worksPage.metaTitle,
  description: worksPage.metaDescription,
  alternates: { canonical: "/works" },
  openGraph: {
    title: worksPage.metaTitle,
    description: worksPage.metaDescription,
    url: "/works",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function WorksPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-brand-ink-950 py-16 text-white sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 right-[-12%] h-[32rem] w-[32rem] rounded-full bg-brand-violet-600/30 blur-3xl"
          />
          <Container className="relative flex flex-col gap-5">
            <span className="inline-flex w-fit items-center rounded-full border border-brand-violet-400/30 bg-brand-violet-600/15 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-brand-violet-400 uppercase">
              {worksPage.eyebrow}
            </span>
            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              {worksPage.title}{" "}
              <span className="text-brand-violet-400">{worksPage.titleHighlight}</span>
            </h1>
            <p className="max-w-xl text-lg text-brand-muted-200">{worksPage.description}</p>
          </Container>
        </section>

        <WorksGrid />

        <section className="border-t border-brand-border bg-brand-surface py-16 sm:py-20">
          <Container className="flex flex-col items-center gap-5 text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-brand-ink-900 sm:text-4xl">
              {worksPage.ctaTitle}
            </h2>
            <p className="max-w-xl text-brand-muted-600">{worksPage.ctaDescription}</p>
            <Button href="/#contact">Get a Free Quote</Button>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
