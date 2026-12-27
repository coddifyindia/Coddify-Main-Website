import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { works } from "@/content/works";

export function WorksGrid() {
  return (
    <section aria-label="Projects" className="py-16 sm:py-24">
      <Container>
        <ul className="grid gap-8 md:grid-cols-2">
          {works.map((work, index) => (
            <li
              key={work.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface transition-shadow focus-within:ring-2 focus-within:ring-brand-violet-600 hover:shadow-lg hover:shadow-brand-violet-600/10"
            >
              <div className="flex items-center gap-1.5 border-b border-brand-border bg-brand-violet-100 px-4 py-3">
                <span aria-hidden className="size-2.5 rounded-full bg-brand-muted-200" />
                <span aria-hidden className="size-2.5 rounded-full bg-brand-muted-200" />
                <span aria-hidden className="size-2.5 rounded-full bg-brand-muted-200" />
                <span className="ml-3 truncate text-xs font-medium text-brand-muted-600">
                  {work.domain}
                </span>
              </div>
              <Image
                src={work.image}
                alt={`Home page of the ${work.name} website`}
                width={1600}
                height={1000}
                sizes="(min-width: 1152px) 536px, (min-width: 768px) 50vw, 100vw"
                loading={index < 2 ? "eager" : "lazy"}
                className="aspect-[16/10] w-full border-b border-brand-border object-cover object-top"
              />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold tracking-[0.14em] text-brand-violet-600 uppercase">
                    {work.category}
                  </p>
                  <span className="shrink-0 rounded-full bg-brand-violet-100 px-3 py-1 text-xs font-semibold text-brand-violet-700">
                    {work.kind}
                  </span>
                </div>
                <h2 className="font-heading text-xl font-bold text-brand-ink-900">{work.name}</h2>
                <p className="text-sm text-brand-muted-600">{work.description}</p>
                {/* The ::after layer makes the whole card clickable through this one link. */}
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${work.name} (opens in a new tab)`}
                  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-1 text-sm font-semibold text-brand-violet-600 outline-none after:absolute after:inset-0 group-hover:text-brand-violet-700"
                >
                  Visit website
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
