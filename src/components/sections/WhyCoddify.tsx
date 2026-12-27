import { IndianRupee, Code, MessagesSquare, HeartHandshake, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators } from "@/content/differentiators";

const iconMap: Record<string, LucideIcon> = {
  IndianRupee,
  Code,
  MessagesSquare,
  HeartHandshake,
};

export function WhyCoddify() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="grid gap-8 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          align="left"
          eyebrow="Why Coddify"
          title="Built by two people who'd rather earn your trust than your first invoice"
          description="We picked our pricing, our process, and our tech stack around one goal: making a professional website realistic for a business that hasn't gone digital yet."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {differentiators.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div key={item.title} className="flex flex-col gap-3 rounded-2xl border border-brand-border bg-white p-5">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-violet-100 text-brand-violet-600">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-base font-bold text-brand-ink-900">{item.title}</h3>
                <p className="text-sm text-brand-muted-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
