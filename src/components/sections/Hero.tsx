import { CalendarClock, RefreshCcw, Wallet, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { hero, promises } from "@/content/promises";

const iconMap: Record<string, LucideIcon> = { CalendarClock, RefreshCcw, Wallet };

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-brand-ink-950 pt-16 pb-20 text-white sm:pt-24 sm:pb-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-12%] h-[32rem] w-[32rem] rounded-full bg-brand-violet-600/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 left-[-10%] h-96 w-96 rounded-full bg-brand-violet-700/25 blur-3xl"
      />
      <Container className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center rounded-full border border-brand-violet-400/30 bg-brand-violet-600/15 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-brand-violet-400 uppercase">
            {hero.eyebrow}
          </span>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            {hero.title} <span className="text-brand-violet-400">{hero.titleHighlight}</span>
          </h1>
          <p className="max-w-xl text-lg text-brand-muted-200">{hero.description}</p>
          <div className="flex flex-wrap gap-4">
            <Button href="#contact">Get a Free Quote</Button>
            <Button href="#process" variant="ghostDark">
              See how we work
            </Button>
          </div>
        </div>

        <ul className="flex flex-col gap-4">
          {promises.map((promise) => {
            const Icon = iconMap[promise.icon];
            return (
              <li
                key={promise.title}
                className="flex items-start gap-4 rounded-2xl border border-brand-ink-700 border-l-4 border-l-brand-violet-400 bg-brand-ink-800/80 p-5 backdrop-blur"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-violet-600/20 text-brand-violet-400">
                  <Icon className="size-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-heading text-lg font-bold text-white">{promise.title}</p>
                  <p className="text-sm text-brand-muted-200">{promise.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
