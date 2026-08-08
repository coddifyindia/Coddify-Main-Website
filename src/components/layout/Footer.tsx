import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site, whatsappLink } from "@/content/site";

export function Footer() {
  const wa = whatsappLink();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-border bg-brand-navy-950 text-brand-slate-400">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="font-heading text-xl font-extrabold text-white">
            {site.name}
            <span className="text-brand-teal-500">.in</span>
          </span>
          <p className="text-sm">{site.subTagline}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Quick links</h3>
          <a href="#services" className="text-sm hover:text-white">Services</a>
          <a href="#pricing" className="text-sm hover:text-white">Packages</a>
          <a href="#process" className="text-sm hover:text-white">Process</a>
          <a href="#faq" className="text-sm hover:text-white">FAQ</a>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Contact</h3>
          <a href={`mailto:${site.contactEmail}`} className="flex items-center gap-2 text-sm hover:text-white">
            <Mail className="size-4 shrink-0" />
            {site.contactEmail}
          </a>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-white">
              <MessageCircle className="size-4 shrink-0" />
              Chat on WhatsApp
            </a>
          ) : null}
          <span className="flex items-center gap-2 text-sm">
            <MapPin className="size-4 shrink-0" />
            {site.location}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Get started</h3>
          <a href="#contact" className="text-sm hover:text-white">Request a free quote</a>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6 text-center text-xs">
        © {year} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
