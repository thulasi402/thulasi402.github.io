import Icon, { type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export type Tone = "blue" | "cyan" | "violet";

const tones: Record<Tone, string> = {
  blue: "border-blue-400/25 bg-blue-500/10 text-blue-300",
  cyan: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
  violet: "border-violet-400/25 bg-violet-500/10 text-violet-300",
};

export default function IconTile({
  name,
  tone = "blue",
  className,
}: {
  name: IconName;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-xl border shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)]",
        tones[tone],
        className,
      )}
    >
      <Icon name={name} className="size-5" />
    </span>
  );
}
