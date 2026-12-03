import { cn } from "@/lib/cn";

export default function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-[10px] bg-linear-to-br from-blue-500 to-cyan-400 font-mono text-[13px] font-bold tracking-tight text-slate-950 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.45),0_8px_22px_-8px_rgb(59_130_246/0.9)]",
        className,
      )}
    >
      TR
    </span>
  );
}
