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
    <section className="relative overflow-hidden bg-brand-ink-950 py-14 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-violet-600/20 blur-3xl"
      />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-violet-400">
          <Sparkles className="size-4" />
          Now accepting founding clients
        </span>
        <h2 className="max-w-2xl font-heading text-3xl font-bold text-balance text-white sm:text-4xl">
          We&apos;re new — and that means you get our full attention on every project
        </h2>
        <p className="max-w-xl text-pretty text-brand-muted-200">
          As a founding client, you work directly with the two of us, not a rotating account team.
          Your feedback shapes how Coddify builds for every business after you.
        </p>
        <Button href="#contact">Become a founding client</Button>
      </Container>
    </section>
  );
}
