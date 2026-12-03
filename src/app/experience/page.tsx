import { ArrowRight, BriefcaseBusiness, Building2, CalendarDays, MapPin } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { Badge } from "@/components/StatusBadge";
import ButtonLink from "@/components/ui/Button";
import IconTile from "@/components/ui/IconTile";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience, type Role } from "@/data/experience";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { card } from "@/lib/styles";

export const metadata = pageMetadata({
  title: "Professional Experience",
  description:
    "Professional experience of Thulasi Reddy, DevOps Lead: Azure and AKS operations, infrastructure as code, CI/CD and GitOps, observability, governance, and cloud cost optimization.",
  path: "/experience/",
});

const stats = [
  { value: profile.experienceYears.it, label: "Years in IT" },
  { value: profile.experienceYears.devops, label: "Years in DevOps" },
  { value: experience.current.title, label: "Current role" },
  { value: "Azure and AKS", label: "Primary platform" },
];

function RoleMeta({ role }: { role: Role }) {
  const items = [
    { icon: Building2, label: "Company", value: role.company },
    { icon: CalendarDays, label: "Period", value: role.period },
    { icon: MapPin, label: "Location", value: role.location },
    { icon: BriefcaseBusiness, label: "Employment type", value: role.type },
  ].filter((item) => item.value);

  return (
    <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-fg-muted">
      {items.map(({ icon: Glyph, label, value }) => (
        <div key={label} className="flex items-center gap-2">
          <dt className="sr-only">{label}</dt>
          <Glyph className="size-4 text-fg-subtle" aria-hidden="true" />
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function RoleEntry({ role, current }: { role: Role; current?: boolean }) {
  return (
    <li className="relative pl-10 sm:pl-14">
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-0 top-1.5 grid size-6 place-items-center rounded-full border sm:left-1",
          current ? "border-accent/60 bg-accent/15" : "border-line-strong bg-surface",
        )}
      >
        <span className={cn("size-2 rounded-full", current ? "bg-accent" : "bg-fg-subtle")} />
      </span>

      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-2xl font-semibold tracking-tight text-fg dark:text-white sm:text-3xl">{role.title}</h3>
        {current ? <Badge tone="green">Current role</Badge> : null}
      </div>
      <RoleMeta role={role} />

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {role.responsibilities.map((group, index) => (
          <section
            key={group.category}
            aria-label={group.category}
            className={cn(
              card,
              "reveal p-6 sm:p-7",
              index === role.responsibilities.length - 1 && role.responsibilities.length % 2 === 1 && "lg:col-span-2",
            )}
          >
            <div className="flex items-center gap-4">
              <IconTile name={group.icon} />
              <h4 className="text-lg font-semibold tracking-tight text-fg dark:text-white">{group.category}</h4>
            </div>
            <ul
              className={cn(
                "mt-5 grid gap-3",
                index === role.responsibilities.length - 1 && role.responsibilities.length % 2 === 1 && "lg:grid-cols-2 lg:gap-x-8",
              )}
            >
              {group.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </li>
  );
}

export default function ExperiencePage() {
  const { current, previousRoles, keyAreas } = experience;

  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Professional experience"
        description={`${profile.experienceYears.it} years in IT, including ${profile.experienceYears.devops} years in DevOps engineering. Currently a ${profile.role}, leading cloud infrastructure and Kubernetes platform work.`}
      >
        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((stat) => (
            <li key={stat.label} className="bg-surface p-5 sm:p-6">
              <p className="text-2xl font-semibold tracking-tight text-fg dark:text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1.5 text-sm leading-snug text-fg-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </PageHeader>

      <Section>
        <SectionHeading
          eyebrow="Timeline"
          title="Roles and responsibilities"
          description="What I am responsible for today, grouped by area."
        />

        <ol className="relative mt-14 space-y-16 before:absolute before:bottom-2 before:left-[11px] before:top-3 before:w-px before:bg-linear-to-b before:from-accent/70 before:via-line-strong before:to-transparent sm:before:left-[15px]">
          <RoleEntry role={current} current />

          {previousRoles.map((role) => (
            <RoleEntry key={`${role.title}-${role.company}`} role={role} />
          ))}

          {previousRoles.length === 0 ? (
            <li className="relative pl-10 sm:pl-14">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-line-strong bg-surface sm:left-1"
              >
                <span className="size-2 rounded-full bg-fg-subtle" />
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-fg dark:text-white">Earlier career</h3>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-fg-muted">
                The earlier part of my {profile.experienceYears.it} years in IT, including the start of my DevOps
                engineering work.
              </p>
            </li>
          ) : null}
        </ol>
      </Section>

      <Section tone="raised">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Key areas"
              title="Where the experience concentrates"
              description="The themes that run through the role. Each one is covered in more depth in the case studies."
            />
            <div className="mt-8">
              <ButtonLink href="/projects/" variant="secondary" size="sm">
                Engineering projects
                <ArrowRight
                  className="size-4 transition-transform group-hover/btn:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {keyAreas.map((area, index) => (
              <li
                key={area}
                className={cn(card, "flex items-center gap-4 px-5 py-4 text-[15px] font-medium text-fg")}
              >
                <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
                {area}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <div className="pt-20 sm:pt-24">
        <CtaBanner />
      </div>
    </>
  );
}
