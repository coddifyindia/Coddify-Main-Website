import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqItems } from "@/content/faq";

export function FAQ() {
  return (
    <section id="faq" className="py-14 sm:py-20">
      <Container className="flex flex-col gap-8 sm:gap-12">
        <SectionHeading eyebrow="FAQ" title="Questions you might have" />
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-brand-border bg-white p-5 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-brand-ink-900">
                {item.question}
                <ChevronDown className="size-5 shrink-0 text-brand-muted-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-brand-muted-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
