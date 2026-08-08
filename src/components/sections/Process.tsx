import {
  MessageCircle,
  PenTool,
  Code2,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/process";

const iconMap: Record<string, LucideIcon> = {
  MessageCircle,
  PenTool,
  Code2,
  Rocket,
  ShieldCheck,
};

export function Process() {
  const lastStep = processSteps.length;

  return (
    <section id="process" className="bg-brand-bg py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="How it works"
          title="From first chat to live website"
          description="A clear, five-step process so you always know what happens next."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => {
            const Icon = iconMap[step.icon];
            return (
              <div
                key={step.step}
                className="group relative flex flex-col gap-4 rounded-2xl border border-brand-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-teal-600/40 hover:shadow-lg hover:shadow-brand-teal-600/10"
              >
                <div className="relative inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-teal-600 text-white shadow-sm shadow-brand-teal-600/30 transition-colors group-hover:bg-brand-teal-500">
                  <Icon className="size-5" />
                  <span className="absolute -top-2 -right-2 inline-flex size-6 items-center justify-center rounded-full bg-brand-navy-900 text-[11px] font-bold text-white ring-2 ring-white">
                    {step.step}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-heading text-base font-bold text-brand-navy-900">{step.title}</h3>
                  <p className="text-sm text-brand-slate-600">{step.description}</p>
                </div>
                {step.step < lastStep ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[2.75rem] -right-6 hidden h-px w-6 bg-gradient-to-r from-brand-teal-600/50 to-brand-teal-600/0 lg:block"
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
