import { Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

/**
 * We're a new agency with no client history yet — showing fabricated
 * testimonials here would be dishonest. This section is an honest
 * "founding client" pitch instead. Replace with real testimonials
 * once you have delivered projects.
 */
export function Testimonials() {
  return (
    <section className="bg-brand-navy-900 py-20 sm:py-28">
      <Container className="flex flex-col items-center gap-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-teal-500">
          <Sparkles className="size-4" />
          Now accepting founding clients
        </span>
        <h2 className="max-w-2xl font-heading text-3xl font-bold text-white sm:text-4xl">
          We&apos;re new — and that means you get our full attention on every project
        </h2>
        <p className="max-w-xl text-brand-slate-400">
          As a founding client, you work directly with the two of us, not a rotating account team.
          Your feedback shapes how Coddify builds for every business after you.
        </p>
        <Button href="#contact">Become a founding client</Button>
      </Container>
    </section>
  );
}
