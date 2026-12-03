import { ArrowRight, Award, BadgeCheck, CirclePlus, ExternalLink } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { Badge } from "@/components/StatusBadge";
import ButtonLink from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications, type Certification } from "@/data/certifications";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { card } from "@/lib/styles";

export const metadata = pageMetadata({
  title: "Certifications",
  description:
    "Professional certifications held by Thulasi Reddy, including Microsoft Azure Administrator Associate (AZ-104).",
  path: "/certifications/",
});

const shown = certifications.filter((certification) => certification.visible);
const completed = shown.filter((certification) => certification.status === "completed");
const inPreparation = shown.filter((certification) => certification.status === "in-preparation");

function CompletedCertification({ certification }: { certification: Certification }) {
  return (
    <article className="gradient-border relative overflow-hidden rounded-3xl">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 size-72 rounded-full bg-blue-500/15 blur-3xl"
      />
      <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4">
            <span className="grid size-14 place-items-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-blue-300 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.1)]">
              <Award className="size-7" aria-hidden="true" />
            </span>
            <Badge tone="green">Completed</Badge>
          </div>

          <p className="mt-8 font-mono text-sm font-medium tracking-[0.18em] text-accent">{certification.code}</p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-fg dark:text-white sm:text-4xl">
            {certification.name}
          </h2>

          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="text-xs text-fg-subtle">Issued by</dt>
              <dd className="mt-1 text-[15px] font-medium text-fg">{certification.issuer}</dd>
            </div>
            {certification.year ? (
              <div>
                <dt className="text-xs text-fg-subtle">Year</dt>
                <dd className="mt-1 text-[15px] font-medium text-fg">{certification.year}</dd>
              </div>
            ) : null}
            <div>
              <dt className="text-xs text-fg-subtle">Exam</dt>
              <dd className="mt-1 text-[15px] font-medium text-fg">{certification.code}</dd>
            </div>
          </dl>

          {certification.credentialUrl ? (
            <div className="mt-auto pt-8">
              <ButtonLink href={certification.credentialUrl} external variant="secondary">
                <BadgeCheck className="size-4" aria-hidden="true" />
                Verify credential
                <ExternalLink className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          ) : null}
        </div>

        {certification.covers && certification.covers.length > 0 ? (
          <div className="rounded-2xl border border-line bg-canvas/50 p-6 sm:p-7">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-fg-subtle">
              What the certification covers
            </h3>
            <ul className="mt-5 space-y-4">
              {certification.covers.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-fg-muted">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-cyan-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Certifications"
        title="Certifications"
        description="Credentials that back the hands-on work. A certification is listed as completed only once it has been earned."
      />

      <Section>
        <div className="grid gap-6">
          {completed.map((certification) => (
            <CompletedCertification key={certification.code} certification={certification} />
          ))}
        </div>

        <div className={cn("grid gap-5 sm:grid-cols-2", completed.length > 0 && "mt-6")}>
          {inPreparation.map((certification) => (
            <article key={certification.code} className={cn(card, "p-6 sm:p-7")}>
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-sm font-medium tracking-[0.18em] text-accent">{certification.code}</p>
                <Badge tone="amber">In preparation</Badge>
              </div>
              <h2 className="mt-4 text-xl font-semibold tracking-tight text-fg dark:text-white">{certification.name}</h2>
              <p className="mt-2 text-sm text-fg-muted">{certification.issuer}</p>
            </article>
          ))}

          <div
            className={cn(
              "flex items-start gap-4 rounded-2xl border border-dashed border-line-strong p-6 sm:p-7",
              inPreparation.length % 2 === 0 && "sm:col-span-2",
            )}
          >
            <CirclePlus className="mt-0.5 size-5 shrink-0 text-fg-subtle" aria-hidden="true" />
            <div>
              <h2 className="text-base font-semibold text-fg">More certifications</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-subtle">
                Further certifications will be listed here once they are completed.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading
          eyebrow="In practice"
          title="Where the certification is applied"
          description="Azure administration is the foundation for the infrastructure, governance, and automation work described across this site."
          action={
            <ButtonLink href="/expertise/" variant="secondary" size="sm">
              Technical expertise
              <ArrowRight
                className="size-4 transition-transform group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
          }
        />
      </Section>

      <div className="pt-20 sm:pt-24">
        <CtaBanner />
      </div>
    </>
  );
}
