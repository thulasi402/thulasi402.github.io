import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-accent to-cyan-300/40" />
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  as?: "h2" | "h3";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading className="mt-4 text-3xl font-semibold tracking-tight text-balance text-fg dark:text-white sm:text-4xl">
          {title}
        </Heading>
        {description ? (
          <p className="mt-4 text-base leading-relaxed text-pretty text-fg-muted sm:text-lg">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
