"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "@/content/navigation";

export function Header() {
  const [open, setOpen] = useState(false);

  // While the phone menu fills the screen, hold the page still behind it and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-brand-surface">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="Coddify home" className="flex" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-5 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium whitespace-nowrap text-brand-muted-600 hover:text-brand-violet-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/#contact" className="px-5 py-2.5 text-sm whitespace-nowrap">
            Get a Free Quote
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center -mr-2.5 rounded-md p-2.5 text-brand-ink-900 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      {open ? (
        <div className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-brand-border bg-brand-surface md:hidden">
          <Container className="flex min-h-full flex-col py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-brand-border py-4 font-heading text-xl font-semibold text-brand-ink-900"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button href="/#contact" className="mt-auto py-4 text-base" onClick={() => setOpen(false)}>
              Get a Free Quote
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
