import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

export interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
}

export default function PageHeader({ eyebrow, title, description, breadcrumbs, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-black/[0.06] dark:border-white/[0.07]">
      <div aria-hidden="true" className="pattern-grid fade-radial absolute inset-0 -z-10" />
      <Container className="animate-fade-up pb-14 pt-12 sm:pb-20 sm:pt-16">
        {breadcrumbs ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            {/* One line: the current page, always last, is the part that truncates on small screens. */}
            <ol className="flex items-center gap-1.5 text-sm text-fg-subtle">
              {breadcrumbs.map((crumb, index) => (
                <li
                  key={crumb.label}
                  className={cn("flex items-center gap-1.5", crumb.href ? "shrink-0" : "min-w-0")}
                >
                  {index > 0 ? <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" /> : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition-colors hover:text-fg dark:hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="truncate text-fg-muted">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-fg dark:text-white sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-pretty text-fg-muted">{description}</p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
