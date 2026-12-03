import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/cn";

interface SectionProps {
  children: ReactNode;
  id?: string;
  /** "raised" draws a slightly lighter band to separate neighbouring sections. */
  tone?: "plain" | "raised";
  className?: string;
  "aria-labelledby"?: string;
}

export default function Section({ children, id, tone = "plain", className, ...rest }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-24",
        tone === "raised" && "border-y border-white/[0.06] bg-surface/60",
        className,
      )}
      {...rest}
    >
      <Container>{children}</Container>
    </section>
  );
}
