import { LayoutTemplate, Globe, Database, LifeBuoy, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/services";

const iconMap: Record<string, LucideIcon> = {
  LayoutTemplate,
  Globe,
  Database,
  LifeBuoy,
};

export function Services() {
  return (
    <section id="services" className="py-14 sm:py-20">
      <Container className="flex flex-col gap-8 sm:gap-12">
        <SectionHeading
          eyebrow="What we do"
          title="Everything your business needs to show up online"
          description="From a single landing page to a fully custom web app — we build what fits your business, not what fits an agency template."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="flex flex-col gap-4 rounded-2xl border border-brand-border bg-brand-surface p-6 transition-shadow hover:shadow-lg hover:shadow-brand-violet-600/10"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-violet-100 text-brand-violet-600">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-bold text-brand-ink-900">{service.title}</h3>
                <p className="text-sm text-brand-muted-600">{service.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
