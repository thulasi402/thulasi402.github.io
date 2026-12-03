import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StageBadge } from "@/components/StatusBadge";
import IconTile from "@/components/ui/IconTile";
import { TagList } from "@/components/ui/Tag";
import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { card, cardHover, stretchedLink } from "@/lib/styles";

interface ProductCardProps {
  product: Product;
  className?: string;
  /** Heading level of the product name; depends on where the card is used. */
  as?: "h2" | "h3";
}

export default function ProductCard({ product, className, as: Heading = "h3" }: ProductCardProps) {
  return (
    <article className={cn(card, cardHover, "group flex flex-col p-6 sm:p-8", className)}>
      <div className="flex items-start justify-between gap-4">
        <IconTile name={product.icon} tone="cyan" />
        <StageBadge stage={product.stage} />
      </div>

      <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300">
        {product.category}
      </p>
      <Heading className="mt-2.5 text-2xl font-semibold tracking-tight text-fg dark:text-white">
        <Link href={`/products/${product.slug}/`} className={stretchedLink}>
          {product.name}
        </Link>
      </Heading>
      <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{product.positioning}</p>

      <div className="mt-6">
        <p className="text-xs font-medium text-fg-subtle">{product.targets.label}</p>
        <TagList items={product.targets.items} className="mt-2.5" />
      </div>

      <p
        aria-hidden="true"
        className="mt-auto flex items-center gap-1.5 pt-7 text-sm font-medium text-cyan-300 transition-colors group-hover:text-fg dark:text-white"
      >
        View product
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </p>
    </article>
  );
}
