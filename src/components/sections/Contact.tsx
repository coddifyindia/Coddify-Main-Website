import { Mail, MessageCircle, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { site, whatsappLink } from "@/content/site";

export function Contact() {
  const wa = whatsappLink();

  return (
    <section id="contact" className="bg-brand-bg py-14 sm:py-20">
      <Container className="grid gap-8 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <SectionHeading
            align="left"
            eyebrow="Get in touch"
            title="Tell us about your business"
            description="Fill in the form and we'll get back to you within 24 hours with a clear quote — no jargon, no pressure."
          />
          <div className="flex flex-col gap-4">
            <a href={`mailto:${site.contactEmail}`} className="flex items-center gap-3 text-sm text-brand-ink-900">
              <Mail className="size-5 text-brand-violet-600" />
              {site.contactEmail}
            </a>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-brand-ink-900">
                <MessageCircle className="size-5 text-brand-violet-600" />
                Chat with us on WhatsApp
              </a>
            ) : null}
            <span className="flex items-center gap-3 text-sm text-brand-ink-900">
              <Clock className="size-5 text-brand-violet-600" />
              We usually reply within 24 hours
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
