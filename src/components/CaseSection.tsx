import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export interface PageSection {
  id: string;
  label: string;
}

/** Body of a detail page: an "On this page" strip, then the numbered sections. */
export function CaseLayout({ sections, children }: { sections: PageSection[]; children: ReactNode }) {
  return (
    <div className="pb-16 sm:pb-20">
      <nav
        aria-label="On this page"
        className="border-b border-white/[0.07] bg-canvas/85 backdrop-blur-md lg:sticky lg:top-16 lg:z-30"
      >
        <Container>
          <ol className="-mx-5 flex gap-1 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:mx-0 sm:px-0">
            {sections.map((section, index) => (
              <li key={section.id} className="shrink-0">
                <a
                  href={`#${section.id}`}
                  className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-fg-muted transition-colors hover:bg-white/[0.06] hover:text-fg dark:text-white"
                >
                  <span aria-hidden="true" className="font-mono text-[11px] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </nav>
      <Container>{children}</Container>
    </div>
  );
}

interface CaseSectionProps {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
  /** Puts the content under the heading at full width instead of beside it. Use for diagrams. */
  wide?: boolean;
  className?: string;
}

/** A numbered section: heading in a left-hand column on large screens, content beside it. */
export default function CaseSection({ id, number, title, children, wide = false, className }: CaseSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        // The page already offsets anchors by the navbar height; from lg up the sticky strip needs a little more.
        "border-t border-white/[0.07] py-12 first:border-t-0 sm:py-16 lg:scroll-mt-6",
        !wide && "lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-14 xl:grid-cols-[18rem_minmax(0,1fr)]",
        className,
      )}
    >
      <div className={cn(!wide && "lg:sticky lg:top-36 lg:self-start")}>
        <p aria-hidden="true" className="font-mono text-sm text-accent">
          {String(number).padStart(2, "0")}
        </p>
        <h2 id={headingId} className="mt-2 text-2xl font-semibold tracking-tight text-fg dark:text-white sm:text-[1.75rem]">
          {title}
        </h2>
      </div>
      <div className={cn("mt-7 min-w-0", !wide && "lg:mt-0")}>{children}</div>
    </section>
  );
}

export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-3xl space-y-5 text-[17px] leading-[1.75] text-fg-muted">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
