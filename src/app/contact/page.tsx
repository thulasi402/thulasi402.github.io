import type { ReactNode } from "react";
import { ExternalLink, FileText, Mail, MapPin } from "lucide-react";
import CopyButton from "@/components/CopyButton";
import LogoMark from "@/components/Logo";
import PageHeader from "@/components/PageHeader";
import ResumeButton from "@/components/ResumeButton";
import Section from "@/components/Section";
import { Badge } from "@/components/StatusBadge";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import ButtonLink from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { getResumeHref } from "@/lib/resume";
import { card } from "@/lib/styles";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Thulasi Reddy, DevOps Lead based in Hyderabad, India, about cloud infrastructure, Kubernetes, and platform engineering.",
  path: "/contact/",
});

interface ChannelProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  action?: ReactNode;
  pending?: boolean;
}

function Channel({ icon, label, children, action, pending }: ChannelProps) {
  return (
    <li
      className={cn(
        "flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6",
        pending ? "rounded-2xl border border-dashed border-line-strong" : card,
      )}
    >
      <div className="flex min-w-0 items-center gap-4">
        <span
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-xl border",
            pending
              ? "border-line bg-white/[0.02] text-fg-subtle"
              : "border-blue-400/25 bg-blue-500/10 text-blue-300 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)]",
          )}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-fg-subtle">{label}</h3>
          <div className={cn("mt-1.5 text-[15px] break-words", pending ? "text-fg-subtle" : "font-medium text-fg")}>
            {children}
          </div>
        </div>
      </div>
      {action ? <div className="flex shrink-0 flex-wrap gap-2">{action}</div> : null}
    </li>
  );
}

export default function ContactPage() {
  const hasResume = getResumeHref() !== null;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="The best ways to reach me about DevOps, cloud infrastructure, Kubernetes, and platform engineering."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-8">
          <div className="gradient-border relative h-fit overflow-hidden rounded-3xl p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -left-20 -top-24 size-72 rounded-full bg-blue-500/15 blur-3xl"
            />
            <div className="relative">
              <LogoMark className="size-14 rounded-2xl text-lg" />
              <h2 className="mt-7 text-3xl font-semibold tracking-tight text-fg dark:text-white">{profile.name}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {profile.contactTitles.map((title) => (
                  <li
                    key={title}
                    className="rounded-full border border-line-strong bg-white/[0.03] px-3 py-1 font-mono text-xs text-fg-muted"
                  >
                    {title}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2.5 text-[15px] text-fg">
                <MapPin className="size-4 text-accent" aria-hidden="true" />
                <span>
                  <span className="sr-only">Location: </span>
                  {profile.location}
                </span>
              </p>
              <p className="mt-6 border-t border-white/[0.07] pt-6 text-sm leading-relaxed text-fg-muted">
                Happy to talk about cloud infrastructure, Kubernetes platforms, automation, observability, and the
                products I am building.
              </p>
            </div>
          </div>

          <div>
            <h2 className="sr-only">Contact channels</h2>
            <ul className="grid gap-4">
              {profile.email ? (
                <Channel
                  icon={<Mail className="size-5" aria-hidden="true" />}
                  label="Email"
                  action={
                    <>
                      <CopyButton value={profile.email} label="Copy email address" />
                      <ButtonLink href={`mailto:${profile.email}`} size="sm">
                        Send email
                      </ButtonLink>
                    </>
                  }
                >
                  <a href={`mailto:${profile.email}`} className="transition-colors hover:text-fg dark:text-white">
                    {profile.email}
                  </a>
                </Channel>
              ) : (
                <Channel
                  icon={<Mail className="size-5" aria-hidden="true" />}
                  label="Email"
                  pending
                  action={<Badge tone="slate">Coming soon</Badge>}
                >
                  A professional email address will be added here.
                </Channel>
              )}

              {profile.linkedIn ? (
                <Channel
                  icon={<LinkedInIcon className="size-5" />}
                  label="LinkedIn"
                  action={
                    <ButtonLink href={profile.linkedIn} external variant="secondary" size="sm">
                      View profile
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </ButtonLink>
                  }
                >
                  {profile.linkedIn.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                </Channel>
              ) : (
                <Channel
                  icon={<LinkedInIcon className="size-5" />}
                  label="LinkedIn"
                  pending
                  action={<Badge tone="slate">Coming soon</Badge>}
                >
                  A LinkedIn profile link will be added here.
                </Channel>
              )}

              <Channel
                icon={<GitHubIcon className="size-5" />}
                label="GitHub"
                action={
                  <ButtonLink href={profile.github} external variant="secondary" size="sm">
                    View profile
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </ButtonLink>
                }
              >
                {profile.github.replace("https://", "")}
              </Channel>

              <Channel
                icon={<FileText className="size-5" aria-hidden="true" />}
                label="Resume"
                pending={!hasResume}
                action={<ResumeButton variant="secondary" size="sm" />}
              >
                {hasResume ? "Download my resume as a PDF." : "The resume will be available to download here."}
              </Channel>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
