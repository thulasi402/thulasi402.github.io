import type { MermaidConfig } from "mermaid";
import type { Diagram } from "@/data/architecture";

export type DiagramMode = "wide" | "narrow";

/**
 * A diagram frame at least this wide (in px) gets the diagram in its own direction; anything
 * narrower gets the top-to-bottom layout. The `@container` rule for diagrams in globals.css
 * uses the same number.
 */
export const WIDE_FRAME_MIN = 960;

/** Node styles available to diagram definitions as `:::accent`, `:::data`, and `:::actor`. */
const nodeClasses = `
  classDef default fill:#101b33,stroke:#30446e,stroke-width:1px,color:#a9b9d3;
  classDef accent fill:#102a5c,stroke:#4c8dff,stroke-width:1px,color:#c9dcff;
  classDef data fill:#08262f,stroke:#1fa9c4,stroke-width:1px,color:#bfeaf3;
  classDef actor fill:#0a1020,stroke:#52627f,stroke-width:1px,color:#cbd5e1,stroke-dasharray:4 3;
`;

const themeCSS = `
  .nodeLabel b { color: #ffffff; font-weight: 600; }
  .node rect, .node path, .node polygon { stroke-width: 1px; }
  .node rect { rx: 10px; ry: 10px; }
  .cluster rect { rx: 16px; ry: 16px; }
  .cluster-label .nodeLabel { color: #8496b5; font-size: 12px; font-weight: 500; letter-spacing: 0.03em; }
  .edgeLabel, .edgeLabel p, .edgeLabel .edgeLabel { background-color: #0a1020; color: #8fa3c4; font-size: 12px; }
  .labelBkg { background-color: #0a1020; }
  .flowchart-link { stroke-width: 1.5px; }
`;

/** Site-wide Mermaid configuration. The caller adds the font family, which is only known in the browser. */
export function mermaidConfig(): MermaidConfig {
  return {
    startOnLoad: false,
    securityLevel: "strict",
    suppressErrorRendering: true,
    theme: "base",
    layout: "dagre",
    themeCSS,
    themeVariables: {
      fontSize: "14px",
      background: "#0a1020",
      primaryColor: "#101b33",
      primaryTextColor: "#e8eef9",
      primaryBorderColor: "#30446e",
      secondaryColor: "#0f172b",
      tertiaryColor: "#0b1324",
      lineColor: "#6482bd",
      textColor: "#a9b9d3",
      mainBkg: "#101b33",
      nodeBorder: "#30446e",
      clusterBkg: "#0b1326",
      clusterBorder: "#22304f",
      titleColor: "#8496b5",
      edgeLabelBackground: "#0a1020",
    },
    flowchart: {
      htmlLabels: true,
      curve: "basis",
      nodeSpacing: 36,
      rankSpacing: 52,
      padding: 16,
      useMaxWidth: true,
    },
  };
}

/** Tighter spacing and narrower nodes for the top-to-bottom layout used in narrow frames. */
const narrowFrontmatter = `---
config:
  themeVariables:
    fontSize: 13px
  flowchart:
    wrappingWidth: 104
    minNodeWidth: 96
    nodeSpacing: 16
    rankSpacing: 30
---
`;

type DiagramSource = Pick<Diagram, "definition" | "direction" | "narrow">;

/**
 * Full Mermaid source for a diagram. The wide layout uses the diagram's own direction; the
 * narrow one always flows top to bottom and adds the diagram's `narrow` lines, which keep
 * it to a column or two.
 */
export function buildDefinition(diagram: DiagramSource, narrow: boolean): string {
  const header = narrow ? `${narrowFrontmatter}flowchart TB` : `flowchart ${diagram.direction}`;
  const extra = narrow && diagram.narrow ? diagram.narrow : "";
  return `${header}\n${diagram.definition}\n${extra}\n${nodeClasses}`;
}

/** Both layouts of a diagram, ready to hand to the renderer. */
export function diagramSources(diagram: DiagramSource): Record<DiagramMode, string> {
  return { wide: buildDefinition(diagram, false), narrow: buildDefinition(diagram, true) };
}
