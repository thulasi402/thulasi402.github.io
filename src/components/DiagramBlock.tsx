import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import { Badge, type BadgeTone } from "@/components/StatusBadge";
import { diagramKinds, type Diagram, type DiagramKind } from "@/data/architecture";
import { cn } from "@/lib/cn";
import { diagramSources } from "@/lib/mermaid-config";
import { cardBleed } from "@/lib/styles";

const kindTones: Record<DiagramKind, BadgeTone> = {
  pattern: "blue",
  target: "violet",
  concept: "amber",
};

export function DiagramKindBadge({ kind }: { kind: DiagramKind }) {
  return <Badge tone={kindTones[kind]}>{diagramKinds[kind].label}</Badge>;
}

/**
 * The canvas a diagram is drawn on. On phones it runs edge to edge to give the diagram every
 * available pixel, so its parent needs `px-5` padding for the negative margin to cancel.
 */
export function DiagramCanvas({ diagram, className }: { diagram: Diagram; className?: string }) {
  return (
    <div
      className={cn(
        "pattern-dots -mx-5 border-y border-line bg-canvas/70 px-2 py-5 shadow-[inset_0_0_60px_-20px_rgb(2_6_23)] sm:mx-0 sm:rounded-xl sm:border sm:p-6",
        className,
      )}
    >
      <ArchitectureDiagram title={diagram.title} sources={diagramSources(diagram)} size={diagram.size} />
    </div>
  );
}

interface DiagramFigureProps {
  diagram: Diagram;
  /** Where "more detail" links to; omit on the architecture page itself. */
  detailsHref?: string;
  className?: string;
}

/** Compact diagram with caption, used inside case studies and product pages. */
export function DiagramFigure({ diagram, detailsHref, className }: DiagramFigureProps) {
  return (
    <figure className={cn(cardBleed, "min-w-0 p-5 sm:p-6", className)}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-fg dark:text-white">{diagram.title}</p>
        <DiagramKindBadge kind={diagram.kind} />
      </div>
      <DiagramCanvas diagram={diagram} />
      <figcaption className="mt-5 max-w-4xl text-sm leading-relaxed text-fg-muted">
        {diagram.summary}{" "}
        <span className="text-fg-subtle">{diagramKinds[diagram.kind].description}</span>
        {detailsHref ? (
          <Link
            href={detailsHref}
            className="group mt-3 flex w-fit items-center gap-1.5 font-medium text-accent transition-colors hover:text-fg dark:text-white"
          >
            Components and data flow
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        ) : null}
      </figcaption>
    </figure>
  );
}

interface DiagramBlockProps {
  diagram: Diagram;
  index: number;
}

/** Full write-up of a diagram: explanation, canvas, components, data flow, and relationships. */
export default function DiagramBlock({ diagram, index }: DiagramBlockProps) {
  const headingId = `${diagram.id}-title`;

  return (
    <article id={diagram.id} aria-labelledby={headingId} className={cn(cardBleed, "min-w-0 p-5 sm:p-8")}>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-fg-subtle">{String(index + 1).padStart(2, "0")}</p>
          <h3 id={headingId} className="mt-2 text-2xl font-semibold tracking-tight text-fg dark:text-white">
            {diagram.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{diagram.summary}</p>
        </div>
        {/* The wrapper stops the badge stretching to full width while the header is stacked. */}
        <div className="shrink-0">
          <DiagramKindBadge kind={diagram.kind} />
        </div>
      </header>

      <DiagramCanvas diagram={diagram} className="mt-7" />

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <section aria-label="Components">
          <h4 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">Components</h4>
          <dl className="mt-4 space-y-3.5">
            {diagram.components.map((component) => (
              <div key={component.name}>
                <dt className="text-sm font-medium text-fg dark:text-white">{component.name}</dt>
                <dd className="mt-0.5 text-sm leading-relaxed text-fg-muted">{component.role}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-label="Data flow">
          <h4 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">Data flow</h4>
          <ol className="mt-4 space-y-3.5">
            {diagram.dataFlow.map((step, stepIndex) => (
              <li key={step} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-line-strong font-mono text-[10px] text-fg"
                >
                  {stepIndex + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="Infrastructure relationships">
          <h4 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">Relationships</h4>
          <ul className="mt-4 space-y-3.5">
            {diagram.relationships.map((relationship) => (
              <li key={relationship} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-300/70" />
                {relationship}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="mt-8 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-fg-subtle">{diagramKinds[diagram.kind].description}</p>
        <Link
          href={diagram.related.href}
          className="group flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-fg dark:text-white"
        >
          {diagram.related.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </footer>
    </article>
  );
}
