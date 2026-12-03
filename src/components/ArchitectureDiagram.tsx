"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { MoveHorizontal, RotateCw, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import { mermaidConfig, WIDE_FRAME_MIN, type DiagramMode } from "@/lib/mermaid-config";

type Mermaid = (typeof import("mermaid"))["default"];

type RenderState =
  | { key: string; status: "ready"; svg: string; width: number }
  | { key: string; status: "error" };

interface ArchitectureDiagramProps {
  /** Used as the accessible name of the rendered diagram. */
  title: string;
  /** Complete Mermaid source for each layout. */
  sources: Record<DiagramMode, string>;
  /** Expected [width, height] of each layout, used to reserve space before the diagram renders. */
  size?: Record<DiagramMode, readonly [number, number]>;
  className?: string;
}

let mermaidLoader: Promise<Mermaid> | undefined;

/** Loads and configures Mermaid once, on first use, so pages without a visible diagram never download it. */
function loadMermaid(): Promise<Mermaid> {
  mermaidLoader ??= import("mermaid")
    .then(({ default: mermaid }) => {
      const config = mermaidConfig();
      const fontFamily = getComputedStyle(document.body).fontFamily;

      mermaid.initialize({ ...config, fontFamily, themeVariables: { ...config.themeVariables, fontFamily } });
      return mermaid;
    })
    .catch((error: unknown) => {
      mermaidLoader = undefined;
      throw error;
    });

  return mermaidLoader;
}

function readWidth(svg: string): number {
  const match = /viewBox="[-\d.]+ [-\d.]+ ([\d.]+) [\d.]+"/.exec(svg);
  return match ? Math.ceil(Number(match[1])) : 0;
}

export default function ArchitectureDiagram({ title, sources, size, className }: ArchitectureDiagramProps) {
  const reactId = useId();
  const domId = `diagram-${reactId.replace(/[^a-zA-Z0-9]/g, "")}`;

  const frameRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // The layout follows the width of the frame, not the viewport, so a diagram in a narrow column
  // gets the narrow layout even on a large screen. Unknown until the frame has been measured.
  const [mode, setMode] = useState<DiagramMode | null>(null);
  const [visible, setVisible] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<RenderState | null>(null);
  const [overflowing, setOverflowing] = useState(false);

  const source = mode ? sources[mode] : null;
  const key = `${mode}:${attempt}`;
  const current = state?.key === key ? state : null;
  const ready = current?.status === "ready" ? current : null;
  const readyKey = ready?.key ?? null;

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const resize = new ResizeObserver(() => {
      setMode(frame.clientWidth >= WIDE_FRAME_MIN ? "wide" : "narrow");
    });
    resize.observe(frame);

    // Render only once the diagram is near the viewport.
    const intersection = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          intersection.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    intersection.observe(frame);

    return () => {
      resize.disconnect();
      intersection.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible || !mode || !source) return;
    let cancelled = false;

    (async () => {
      try {
        const mermaid = await loadMermaid();
        await document.fonts.ready;
        const { svg } = await mermaid.render(`${domId}-${mode}`, source);
        if (!cancelled) setState({ key, status: "ready", svg, width: readWidth(svg) });
      } catch (error) {
        console.error(`Could not render the "${title}" diagram.`, error);
        if (!cancelled) setState({ key, status: "error" });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [visible, mode, source, key, domId, title]);

  // Tracks whether the rendered diagram is wider than its frame, to show the scroll hint.
  useEffect(() => {
    const scroller = scrollRef.current;
    if (!readyKey || !scroller) return;

    const observer = new ResizeObserver(() => {
      setOverflowing(scroller.scrollWidth > scroller.clientWidth + 1);
    });

    observer.observe(scroller);
    return () => observer.disconnect();
  }, [readyKey]);

  const scrolls = overflowing && ready !== null;

  return (
    <div ref={frameRef} className={cn("diagram-frame", className)}>
      {current?.status === "error" ? (
        <div role="alert" className="flex min-h-56 flex-col items-center justify-center gap-4 px-4 text-center">
          <TriangleAlert className="size-6 text-amber-300" aria-hidden="true" />
          <p className="max-w-sm text-sm leading-relaxed text-fg-muted">
            This diagram could not be rendered. Its components and data flow are described in the text.
          </p>
          <button
            type="button"
            onClick={() => setAttempt((value) => value + 1)}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-line-strong bg-white/[0.04] px-3.5 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:text-white"
          >
            <RotateCw className="size-4" aria-hidden="true" />
            Try again
          </button>
        </div>
      ) : (
        <>
          <div
            ref={scrollRef}
            className="overflow-x-auto overscroll-x-contain rounded-lg"
            {...(scrolls ? { tabIndex: 0, role: "group", "aria-label": `${title} diagram, scrolls horizontally` } : {})}
          >
            {ready ? (
              <div
                role="img"
                aria-label={`${title} diagram`}
                data-mode={mode}
                className="diagram animate-fade-in"
                style={{ "--diagram-width": `${ready.width}px` } as CSSProperties}
                dangerouslySetInnerHTML={{ __html: ready.svg }}
              />
            ) : (
              <div role="status" className="relative">
                {/* Reserves the space the diagram will take, so the page does not jump when it renders. */}
                {size ? (
                  <div
                    aria-hidden="true"
                    className="diagram-placeholder"
                    style={
                      {
                        "--wide-w": size.wide[0],
                        "--wide-h": size.wide[1],
                        "--narrow-w": size.narrow[0],
                        "--narrow-h": size.narrow[1],
                      } as CSSProperties
                    }
                  />
                ) : (
                  <div aria-hidden="true" className="h-64" />
                )}
                <div className="absolute inset-x-0 top-14 flex flex-col items-center gap-5">
                  <div aria-hidden="true" className="flex items-center gap-3">
                    <span className="h-11 w-16 animate-pulse rounded-lg border border-line bg-white/[0.04] sm:w-28" />
                    <span className="h-px w-6 bg-line-strong sm:w-10" />
                    <span className="h-11 w-16 animate-pulse rounded-lg border border-line bg-white/[0.04] [animation-delay:150ms] sm:w-28" />
                    <span className="h-px w-6 bg-line-strong sm:w-10" />
                    <span className="h-11 w-16 animate-pulse rounded-lg border border-line bg-white/[0.04] [animation-delay:300ms] sm:w-28" />
                  </div>
                  <p className="font-mono text-xs text-fg-subtle">Rendering diagram…</p>
                  <noscript>
                    <p className="px-4 text-center text-sm text-fg-muted">
                      Diagrams need JavaScript. The components and data flow are described in the text.
                    </p>
                  </noscript>
                </div>
              </div>
            )}
          </div>
          {scrolls ? (
            <p className="mt-3 flex items-center justify-center gap-2 font-mono text-[11px] text-fg-subtle">
              <MoveHorizontal className="size-3.5" aria-hidden="true" />
              Scroll sideways to see the whole diagram
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}
