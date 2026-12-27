import { Check, ShieldCheck, Wallet } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { pricingTiers, gstNote, maintenance, paymentTerms } from "@/content/pricing";

export function Pricing() {
  return (
    <section id="pricing" className="bg-brand-bg py-14 sm:py-20">
      <Container className="flex flex-col gap-8 sm:gap-12">
        <SectionHeading
          eyebrow="Packages"
          title="Simple pricing, paid only at the end"
          description="Pick the package that fits where your business is today. Every price includes a full year of free maintenance — and nothing is paid in advance."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "relative flex flex-col gap-6 rounded-2xl border bg-brand-surface p-6",
                tier.highlighted
                  ? "border-brand-violet-600 shadow-lg shadow-brand-violet-600/10 ring-1 ring-brand-violet-600"
                  : "border-brand-border",
              )}
            >
              {tier.highlighted ? (
                <span className="absolute -top-3 left-6 rounded-full bg-brand-violet-600 px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              ) : null}

              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-bold text-brand-ink-900">{tier.name}</h3>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-heading text-3xl font-extrabold text-brand-ink-900">
                    {tier.priceLabel}
                  </span>
                  {tier.price !== null ? (
                    <span className="text-sm font-medium text-brand-muted-400">{gstNote}</span>
                  ) : null}
                </div>
                <span className="text-sm text-brand-muted-400">{tier.delivery}</span>
              </div>

              <p className="text-sm text-brand-muted-600">{tier.description}</p>

              <ul className="flex flex-col gap-2.5">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-brand-muted-600">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-violet-600" />
                    {feature}
                  </li>
                ))}
              </ul>

              <p className="text-xs text-brand-muted-400 italic">{tier.poweredBy}</p>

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

        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-brand-violet-600 p-6 text-center text-white">
            <Wallet className="size-6 text-white" />
            <p className="font-heading text-base font-bold">{paymentTerms.headline}</p>
            <p className="max-w-md text-sm text-brand-violet-100">{paymentTerms.note}</p>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-brand-violet-600/30 bg-brand-violet-100/50 p-6 text-center">
            <ShieldCheck className="size-6 text-brand-violet-600" />
            <p className="font-heading text-base font-bold text-brand-ink-900">{maintenance.headline}</p>
            <p className="max-w-md text-sm text-brand-muted-600">{maintenance.renewalNote}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
