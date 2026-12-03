import type { Metadata } from "next";
import { ArrowRight, House } from "lucide-react";
import ButtonLink from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
  // Overrides the site-wide "index, follow" so the page carries one consistent robots directive.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pattern-grid fade-radial absolute inset-0 -z-10" />
      <Container className="flex min-h-[70dvh] flex-col items-center justify-center py-24 text-center">
        <p className="font-mono text-sm font-medium tracking-[0.3em] text-accent">404</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-fg dark:text-white sm:text-5xl">Page not found</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-fg-muted">
          This page does not exist or has moved. The links below will get you back on track.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            <House className="size-4" aria-hidden="true" />
            Back to home
          </ButtonLink>
          <ButtonLink href="/projects/" variant="secondary" size="lg">
            Engineering projects
            <ArrowRight
              className="size-4 transition-transform group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
