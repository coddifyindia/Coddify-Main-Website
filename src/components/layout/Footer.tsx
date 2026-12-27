import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "@/content/navigation";
import { site, whatsappLink } from "@/content/site";

export function Footer() {
  const wa = whatsappLink();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-ink-950 text-brand-muted-200">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <Logo tone="light" />
          <p className="text-sm">{site.subTagline}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Quick links</h3>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm hover:text-white">
              {link.label}
            </Link>
          ))}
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
          <Link href="/#contact" className="text-sm hover:text-white">
            Request a free quote
          </Link>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6 text-center text-xs">
        © {year} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
