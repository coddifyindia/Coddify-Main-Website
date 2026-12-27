import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Page not found — Coddify" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 items-center py-24">
        <Container className="flex flex-col items-center gap-5 text-center">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-brand-ink-900 sm:text-5xl">
            This page doesn&apos;t exist
          </h1>
          <p className="max-w-xl text-brand-muted-600">
            The link may be old or mistyped. Everything we offer is on the home page.
          </p>
          <Button href="/">Go to the home page</Button>
        </Container>
      </main>
      <Footer />
    </>
  );
}
