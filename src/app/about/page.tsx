import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import IconTile from "@/components/ui/IconTile";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import { products } from "@/data/products";
import { about, profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { card } from "@/lib/styles";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Thulasi Reddy: a DevOps Lead working on cloud infrastructure, Kubernetes platforms, infrastructure as code, observability, cost optimization, and independent products.",
  path: "/about/",
});

const completed = certifications.filter(
  (certification) => certification.visible && certification.status === "completed",
);

const facts: { label: string; value: string; href?: string }[] = [
  { label: "Role", value: profile.role, href: "/experience/" },
  { label: "Based in", value: profile.location },
  {
    label: "Experience",
    value: `${profile.experienceYears.it} years in IT, ${profile.experienceYears.devops} in DevOps`,
  },
  { label: "Primary platform", value: "Microsoft Azure and AKS", href: "/expertise/" },
  ...(completed.length > 0
    ? [
        {
          label: "Certification",
          value: completed.map((certification) => certification.code).join(", "),
          href: "/certifications/",
        },
      ]
    : []),
  { label: "Building", value: `${products.length} independent products`, href: "/products/" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A DevOps Lead focused on platforms that are reliable, automated, and economical to run."
        description="Cloud infrastructure, Kubernetes, and automation are my day-to-day work. Building my own products is how I keep exploring the problems behind them."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-fg dark:text-white sm:text-3xl">My DevOps engineering journey</h2>
            <div className="mt-6 space-y-5 text-[17px] leading-[1.75] text-fg-muted">
              {about.journey.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside aria-label="At a glance" className={cn(card, "h-fit p-6 sm:p-7")}>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">At a glance</h2>
            <dl className="mt-5 divide-y divide-white/[0.07]">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="shrink-0 text-sm text-fg-subtle">{fact.label}</dt>
                  <dd className="text-right text-sm font-medium text-fg">
                    {fact.href ? (
                      <Link
                        href={fact.href}
                        className="group inline-flex items-center gap-1.5 transition-colors hover:text-fg dark:text-white"
                      >
                        {fact.value}
                        <ArrowRight
                          className="size-3.5 text-fg-subtle transition group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </Link>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading
          eyebrow="Areas of work"
          title="What the work covers"
          description="The areas that make up my experience, from running infrastructure to leading the engineering around it."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {about.topics.map((topic) => (
            <li key={topic.title} className={cn(card, "reveal p-6 sm:p-7")}>
              <IconTile name={topic.icon} />
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-fg dark:text-white">{topic.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{topic.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <div className="pt-20 sm:pt-24">
        <CtaBanner />
      </div>
    </>
  );
}
