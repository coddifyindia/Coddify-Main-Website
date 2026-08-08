import { Check, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { pricingTiers, gstNote, maintenance } from "@/content/pricing";

export function Pricing() {
  return (
    <section id="pricing" className="bg-brand-bg py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Packages"
          title="Simple, upfront pricing"
          description="Pick the package that fits where your business is today. Every price includes a full year of free maintenance."
        />

        <div className="grid gap-6 lg:grid-cols-4">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "flex flex-col gap-6 rounded-2xl border bg-white p-6",
                tier.highlighted
                  ? "border-brand-teal-600 shadow-lg shadow-brand-teal-600/10 ring-1 ring-brand-teal-600"
                  : "border-brand-border",
              )}
            >
              {tier.highlighted ? (
                <span className="w-fit rounded-full bg-brand-teal-100 px-3 py-1 text-xs font-semibold text-brand-teal-600">
                  Most popular
                </span>
              ) : null}

              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-bold text-brand-navy-900">{tier.name}</h3>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-heading text-3xl font-extrabold text-brand-navy-900">
                    {tier.priceLabel}
                  </span>
                  {tier.price !== null ? (
                    <span className="text-sm font-medium text-brand-slate-400">{gstNote}</span>
                  ) : null}
                </div>
                <span className="text-sm text-brand-slate-400">{tier.delivery}</span>
              </div>

              <p className="text-sm text-brand-slate-600">{tier.description}</p>

              <ul className="flex flex-col gap-2.5">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-brand-slate-600">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-teal-600" />
                    {feature}
                  </li>
                ))}
              </ul>

              <p className="text-xs text-brand-slate-400 italic">{tier.poweredBy}</p>

              <Button
                href="#contact"
                variant={tier.highlighted ? "primary" : "ghost"}
                className="mt-auto w-full"
              >
                {tier.ctaLabel}
              </Button>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 rounded-2xl border border-brand-teal-600/30 bg-brand-teal-100/40 p-6 text-center">
          <ShieldCheck className="size-6 text-brand-teal-600" />
          <p className="font-heading text-base font-bold text-brand-navy-900">{maintenance.headline}</p>
          <p className="max-w-2xl text-sm text-brand-slate-600">{maintenance.renewalNote}</p>
        </div>
      </Container>
    </section>
  );
}
