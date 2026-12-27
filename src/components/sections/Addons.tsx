import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { addons, gstNote } from "@/content/pricing";

export function Addons() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="flex flex-col gap-8 sm:gap-12">
        <SectionHeading
          eyebrow="Addons"
          title="Add exactly what your business needs"
          description="Pick any addon on top of your website package — priced by what it takes to build, not a one-size-fits-all number."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {addons.map((addon) => (
            <div
              key={addon.id}
              className="grid grid-cols-[auto_1fr] grid-rows-[auto_1fr_auto] gap-x-4 gap-y-2 rounded-xl border border-brand-border bg-white p-5 sm:flex sm:flex-col sm:gap-3"
            >
              <span className="row-span-3 inline-flex size-9 items-center justify-center rounded-lg bg-brand-violet-100 text-brand-violet-600">
                <Plus className="size-4" />
              </span>
              <h3 className="font-heading text-base font-bold sm:text-sm text-brand-ink-900">{addon.name}</h3>
              <p className="text-sm text-brand-muted-600">{addon.description}</p>
              <span className="mt-auto text-sm font-semibold text-brand-ink-900">
                ₹{addon.price.toLocaleString("en-IN")} {gstNote}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
