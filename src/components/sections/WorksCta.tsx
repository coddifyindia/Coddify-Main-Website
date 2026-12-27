import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { worksPage } from "@/content/works";

export function WorksCta() {
  return (
    <section className="border-t border-brand-border bg-brand-surface py-16 sm:py-20">
      <Container className="flex flex-col items-center gap-5 text-center">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-brand-ink-900 sm:text-4xl">
          {worksPage.ctaTitle}
        </h2>
        <p className="max-w-xl text-brand-muted-600">{worksPage.ctaDescription}</p>
        <Button href="/#contact">Get a Free Quote</Button>
      </Container>
    </section>
  );
}
