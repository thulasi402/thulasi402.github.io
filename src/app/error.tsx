"use client"; // Error boundaries must be Client Components.

import { useEffect } from "react";
import { House, RotateCw } from "lucide-react";
import ButtonLink, { buttonClass } from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pattern-grid fade-radial absolute inset-0 -z-10" />
      <Container className="flex min-h-[70dvh] flex-col items-center justify-center py-24 text-center">
        <p className="font-mono text-sm font-medium tracking-[0.3em] text-amber-300">Error</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-fg dark:text-white sm:text-5xl">Something went wrong</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-fg-muted">
          This page could not be displayed. Trying again usually fixes it.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => retry()} className={buttonClass("primary", "lg")}>
            <RotateCw className="size-4" aria-hidden="true" />
            Try again
          </button>
          <ButtonLink href="/" variant="secondary" size="lg">
            <House className="size-4" aria-hidden="true" />
            Back to home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
