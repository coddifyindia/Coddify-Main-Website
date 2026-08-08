import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const trustPoints = [
  "7-day delivery on Starter sites",
  "1 year free maintenance & bug fixes",
  "Built for Indian businesses",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-brand-surface pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-brand-teal-100 blur-3xl"
      />
      <Container className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center rounded-full bg-brand-teal-100 px-4 py-1.5 text-sm font-semibold text-brand-teal-600">
            Websites for Indian Businesses
          </span>
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-brand-navy-900 sm:text-5xl">
            Professional websites at prices built for Indian businesses.
          </h1>
          <p className="max-w-xl text-lg text-brand-slate-600">
            No premium tax — just a fast, reliable website that helps your business show up online,
            backed by a full year of free maintenance and bug fixes.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="#contact">Get a Free Quote</Button>
            <Button href="#pricing" variant="ghost">
              See Packages
            </Button>
          </div>
          <ul className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap sm:gap-6">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm text-brand-slate-600">
                <CheckCircle2 className="size-4 shrink-0 text-brand-teal-600" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md rounded-2xl border border-brand-border bg-white p-2 shadow-xl shadow-brand-navy-900/10">
          <div className="flex items-center gap-1.5 border-b border-brand-border px-3 py-2.5">
            <span className="size-2.5 rounded-full bg-brand-slate-400/50" />
            <span className="size-2.5 rounded-full bg-brand-slate-400/50" />
            <span className="size-2.5 rounded-full bg-brand-slate-400/50" />
            <span className="ml-3 truncate rounded bg-brand-bg px-3 py-1 text-xs text-brand-slate-400">
              yourbusiness.in
            </span>
          </div>
          <div className="flex flex-col gap-3 p-5">
            <div className="h-3 w-2/3 rounded-full bg-brand-navy-900/90" />
            <div className="h-2 w-full rounded-full bg-brand-border" />
            <div className="h-2 w-5/6 rounded-full bg-brand-border" />
            <div className="mt-2 h-24 rounded-xl bg-gradient-to-br from-brand-navy-900 to-brand-teal-600" />
            <div className="flex gap-2 pt-1">
              <div className="h-8 flex-1 rounded-full bg-brand-teal-600/90" />
              <div className="h-8 flex-1 rounded-full bg-brand-border" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
