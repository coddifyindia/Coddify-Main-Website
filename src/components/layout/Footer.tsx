import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { legalLinks, navLinks } from "@/content/navigation";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-ink-950 text-brand-muted-200">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <Logo tone="light" />
          <p className="text-sm">{site.subTagline}</p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-1">Quick links</h3>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="w-fit py-1.5 text-sm hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-1">Contact</h3>
          <a href={`mailto:${site.contactEmail}`} className="flex w-fit items-center gap-2 py-1.5 text-sm hover:text-white">
            <Mail className="size-4 shrink-0" />
            {site.contactEmail}
          </a>
          <WhatsAppLink className="flex w-fit items-center gap-2 py-1.5 text-sm hover:text-white">
            <WhatsAppIcon className="size-4 shrink-0" />
            Chat on WhatsApp
          </WhatsAppLink>
          <span className="flex items-center gap-2 py-1.5 text-sm">
            <MapPin className="size-4 shrink-0" />
            {site.location}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-1">Get started</h3>
          <Link href="/#contact" className="w-fit py-1.5 text-sm hover:text-white">
            Request a free quote
          </Link>
        </div>
      </Container>

      <div className="border-t border-white/10 py-4 text-sm">
        <Container className="flex flex-wrap items-center justify-between gap-x-6">
          <p className="py-2">© {year} {site.name}. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-6">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="py-2 hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
      <WhatsAppButton />
    </footer>
  );
}
