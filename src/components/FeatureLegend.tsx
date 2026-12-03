import { FeatureStatusBadge } from "@/components/StatusBadge";
import { featureStatusDescriptions, type FeatureStatus } from "@/data/products";
import { cn } from "@/lib/cn";

const statuses: FeatureStatus[] = ["implemented", "in-development", "planned"];

/** Explains the three feature statuses used on product pages. */
export default function FeatureLegend({ className }: { className?: string }) {
  return (
    <dl className={cn("grid gap-4 sm:grid-cols-3", className)}>
      {statuses.map((status) => (
        <div key={status} className="rounded-xl border border-line bg-white/[0.02] p-4">
          <dt>
            <FeatureStatusBadge status={status} />
          </dt>
          <dd className="mt-2.5 text-sm leading-relaxed text-fg-muted">{featureStatusDescriptions[status]}</dd>
        </div>
      ))}
    </dl>
  );
}
