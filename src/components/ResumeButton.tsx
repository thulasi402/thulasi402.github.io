import { Download } from "lucide-react";
import ButtonLink, { DisabledButton } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { getResumeHref } from "@/lib/resume";

interface ResumeButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/** A real download link once public/<resumeFile> exists; an explicit "soon" placeholder until then. */
export default function ResumeButton({ variant = "ghost", size = "md", className }: ResumeButtonProps) {
  const href = getResumeHref();

  if (!href) {
    return (
      <DisabledButton size={size} title="The resume has not been published yet" className={className}>
        <Download className="size-4" aria-hidden="true" />
        Download Resume
        <span className="rounded border border-line-strong px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider">
          Soon
        </span>
      </DisabledButton>
    );
  }

  return (
    <ButtonLink href={href} download={profile.resumeDownloadName} variant={variant} size={size} className={className}>
      <Download className="size-4" aria-hidden="true" />
      Download Resume
    </ButtonLink>
  );
}
