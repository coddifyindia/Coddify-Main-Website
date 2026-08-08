import { IndianRupee, Zap, MessagesSquare, HeartHandshake, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators } from "@/content/differentiators";

const iconMap: Record<string, LucideIcon> = {
  IndianRupee,
  Zap,
  MessagesSquare,
  HeartHandshake,
};

export function WhyCoddify() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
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
                <Icon className="size-5 text-brand-teal-600" />
                <h3 className="font-heading text-sm font-bold text-brand-navy-900">{item.title}</h3>
                <p className="text-sm text-brand-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
