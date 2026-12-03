import {
  featureStatusLabels,
  stageLabels,
  type FeatureStatus,
  type ProductStage,
} from "@/data/products";
import { cn } from "@/lib/cn";

const base =
  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium leading-none";

const tones = {
  green: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  amber: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  slate: "border-slate-400/25 bg-slate-400/10 text-slate-300",
  blue: "border-blue-400/30 bg-blue-400/10 text-blue-200",
  violet: "border-violet-400/30 bg-violet-400/10 text-violet-200",
} as const;

export type BadgeTone = keyof typeof tones;

const dots: Record<BadgeTone, string> = {
  green: "bg-emerald-400",
  amber: "bg-amber-300",
  slate: "bg-slate-400",
  blue: "bg-blue-400",
  violet: "bg-violet-400",
};

export function Badge({ tone, children, className }: { tone: BadgeTone; children: string; className?: string }) {
  return (
    <span className={cn(base, tones[tone], className)}>
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dots[tone])} />
      {children}
    </span>
  );
}

const featureTones: Record<FeatureStatus, BadgeTone> = {
  implemented: "green",
  "in-development": "amber",
  planned: "slate",
};

const stageTones: Record<ProductStage, BadgeTone> = {
  "in-development": "amber",
  preview: "blue",
  released: "green",
};

export function FeatureStatusBadge({ status, className }: { status: FeatureStatus; className?: string }) {
  return (
    <Badge tone={featureTones[status]} className={className}>
      {featureStatusLabels[status]}
    </Badge>
  );
}

export function StageBadge({ stage, className }: { stage: ProductStage; className?: string }) {
  return (
    <Badge tone={stageTones[stage]} className={className}>
      {stageLabels[stage]}
    </Badge>
  );
}
