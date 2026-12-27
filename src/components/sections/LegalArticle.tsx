import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import type { LegalPage } from "@/content/legal";
import { site } from "@/content/site";

/** Shared layout for the Privacy and Terms pages. */
export function LegalArticle({ page }: { page: LegalPage }) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-brand-ink-950 py-14 text-white sm:py-20">
          <Container className="flex flex-col gap-4">
            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">{page.title}</h1>
            <p className="max-w-2xl text-lg text-pretty text-brand-muted-200">{page.intro}</p>
            <p className="text-sm text-brand-muted-200">Last updated {page.updated}</p>
          </Container>
        </section>

        <Container className="py-14 sm:py-20">
          <div className="flex max-w-2xl flex-col gap-10">
            {page.sections.map((section) => (
              <section key={section.title} className="flex flex-col gap-3">
                <h2 className="font-heading text-xl font-bold text-brand-ink-900">{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="leading-7 text-pretty text-brand-muted-600">
                    {paragraph}
                  </p>
                ))}
                {section.points ? (
                  <ul className="flex list-disc flex-col gap-2 pl-5 leading-7 text-brand-muted-600 marker:text-brand-violet-600">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
            <p className="border-t border-brand-border pt-8 text-brand-muted-600">
              Questions? Write to{" "}
              <a
                href={`mailto:${site.contactEmail}`}
                className="font-semibold text-brand-violet-600 underline underline-offset-2"
              >
                {site.contactEmail}
              </a>
              .
            </p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
