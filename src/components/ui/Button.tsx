import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition duration-200 active:translate-y-px";

const variants: Record<Variant, string> = {
  primary:
    "bg-linear-to-b from-blue-500 to-blue-600 text-white shadow-[inset_0_1px_0_0_rgb(255_255_255/0.28),0_12px_30px_-12px_rgb(59_130_246/0.9)] hover:from-blue-400 hover:to-blue-500",
  secondary:
    "border border-line-strong bg-white/[0.04] text-fg hover:border-accent/60 hover:bg-white/[0.08] hover:text-white",
  ghost: "text-fg-muted hover:bg-white/[0.06] hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  download?: string;
}

export default function ButtonLink({ href, children, variant, size, className, external, download }: ButtonLinkProps) {
  const classes = buttonClass(variant, size, className);

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  if (download) {
    return (
      <a href={href} className={classes} download={download}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function DisabledButton({
  children,
  size = "md",
  title,
  className,
}: {
  children: ReactNode;
  size?: Size;
  title?: string;
  className?: string;
}) {
  return (
    <span
      aria-disabled="true"
      title={title}
      className={cn(
        "inline-flex cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-dashed border-line-strong font-semibold text-fg-subtle",
        sizes[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
