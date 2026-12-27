import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Work } from "@/content/works";

export function WorkStory({ work }: { work: Work }) {
  return (
    <article>
      <header className="relative overflow-hidden bg-brand-ink-950 pt-12 pb-36 text-white sm:pt-16 sm:pb-48">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-12%] h-[32rem] w-[32rem] rounded-full bg-brand-violet-600/30 blur-3xl"
        />
        <Container className="relative flex flex-col items-start gap-5">
          <Link
            href="/works"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-muted-200 hover:text-white"
          >
            <ArrowLeft aria-hidden className="size-4" />
            All work
          </Link>
          <p className="text-xs font-bold tracking-[0.14em] text-brand-violet-400 uppercase">
            {work.category} · {work.kind}
          </p>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">{work.name}</h1>
          <p className="max-w-xl text-lg text-brand-muted-200">{work.description}</p>
          <Button href={work.url} target="_blank" rel="noopener noreferrer">
            Visit {work.domain}
            <ArrowUpRight aria-hidden className="size-4" />
          </Button>
        </Container>
      </header>

      <Container className="relative -mt-24 sm:-mt-32">
        <Image
          src={work.image}
          alt={`Home page of the ${work.name} website`}
          width={1600}
          height={1000}
          sizes="(min-width: 1152px) 1104px, 100vw"
          loading="eager"
          fetchPriority="high"
          className="w-full rounded-2xl border border-brand-border shadow-xl shadow-brand-ink-950/15"
        />
      </Container>

      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <section aria-labelledby="challenge" className="flex flex-col gap-4">
          <h2 id="challenge" className="font-heading text-2xl font-bold text-brand-ink-900 sm:text-3xl">
            The challenge
          </h2>
          <p className="max-w-xl text-brand-muted-600">{work.challenge}</p>
        </section>

        <section aria-labelledby="built" className="flex flex-col gap-6">
          <h2 id="built" className="font-heading text-2xl font-bold text-brand-ink-900 sm:text-3xl">
            What we built
          </h2>
          <ul className="flex flex-col gap-5">
            {work.built.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span
                  aria-hidden
                  className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-violet-100 text-brand-violet-600"
                >
                  <Check className="size-4" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading font-bold text-brand-ink-900">{item.title}</h3>
                  <p className="text-sm text-brand-muted-600">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      {work.quote ? (
        <Container className="pb-16 sm:pb-24">
          <figure className="flex flex-col gap-5 rounded-2xl bg-brand-ink-950 p-8 text-white sm:p-12">
            <blockquote className="font-heading text-xl font-medium sm:text-2xl">
              “{work.quote.text}”
            </blockquote>
            <figcaption className="text-sm text-brand-muted-200">
              {work.quote.name}, {work.quote.role}
            </figcaption>
          </figure>
        </Container>
      ) : null}
    </article>
  );
}
