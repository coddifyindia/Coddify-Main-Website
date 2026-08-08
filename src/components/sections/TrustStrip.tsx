import { ShieldCheck, IndianRupee, Timer, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";

const points = [
  { icon: IndianRupee, label: "Transparent, upfront pricing" },
  { icon: Timer, label: "Live in as little as 7 days" },
  { icon: Wrench, label: "1 year free maintenance" },
  { icon: ShieldCheck, label: "Built on modern, secure tech" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-brand-border bg-brand-bg py-8">
      <Container className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {points.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center justify-center gap-2 text-center sm:justify-start">
            <Icon className="size-5 shrink-0 text-brand-teal-600" />
            <span className="text-sm font-medium text-brand-navy-900">{label}</span>
          </div>
        ))}
      </Container>
    </section>
  );
}
