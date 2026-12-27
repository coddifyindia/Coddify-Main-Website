import {
  ClipboardList,
  Images,
  Code2,
  MessageSquareText,
  Globe,
  PackageCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { processSteps } from "@/content/process";

const iconMap: Record<string, LucideIcon> = {
  ClipboardList,
  Images,
  Code2,
  MessageSquareText,
  Globe,
  PackageCheck,
};

export function Process() {
  return (
    <section id="process" className="bg-brand-bg py-14 sm:py-20">
      <Container className="flex flex-col gap-8 sm:gap-12">
        <SectionHeading
          eyebrow="How we work"
          title="Six steps from idea to live website"
          description="At every stage you know what happens next, and who does it."
        />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step) => {
            const Icon = iconMap[step.icon];
            return (
              <li
                key={step.step}
                className="flex flex-col gap-4 rounded-2xl border border-brand-border border-t-4 border-t-brand-violet-600 bg-brand-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-violet-600/10"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-violet-600 font-heading text-lg font-bold text-white">
                    {step.step}
                  </span>
                  <h3 className="flex-1 font-heading text-lg font-bold text-brand-ink-900">{step.title}</h3>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-bold",
                      step.owner === "you"
                        ? "bg-brand-violet-100 text-brand-violet-700"
                        : "bg-brand-mint-100 text-brand-mint-700",
                    )}
                  >
                    {step.owner === "you" ? "You" : "We"}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-brand-violet-600" aria-hidden="true" />
                  <p className="text-sm text-brand-muted-600">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
