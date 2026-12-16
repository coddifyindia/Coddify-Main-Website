import { Code, MapPin, MessagesSquare, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";

const points = [
  { icon: Code, label: "No templates, fully custom code" },
  { icon: MessagesSquare, label: "WhatsApp-first communication" },
  { icon: Wrench, label: "1 year free maintenance" },
  { icon: MapPin, label: "Built for Indian businesses" },
];

export function TrustStrip() {
  return (
    <section className="border-b border-brand-border bg-brand-surface py-8">
      <Container className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {points.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center justify-center gap-2 text-center sm:justify-start sm:text-left">
            <Icon className="size-5 shrink-0 text-brand-violet-600" />
            <span className="text-sm font-medium text-brand-ink-900">{label}</span>
          </div>
        ))}
      </Container>
    </section>
  );
}
