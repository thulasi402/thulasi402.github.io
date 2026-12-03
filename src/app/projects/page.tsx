import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import IconTile from "@/components/ui/IconTile";
import { TagList } from "@/components/ui/Tag";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { card, cardHover, stretchedLink } from "@/lib/styles";

export const metadata = pageMetadata({
  title: "Engineering Projects",
  description:
    "Engineering case studies by Thulasi Reddy: Azure and AKS management, centralized logging with the Elastic stack, RabbitMQ monitoring automation, Azure infrastructure automation, and CI/CD and GitOps modernization.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering projects"
        title="Engineering case studies"
        description="Each case study covers the problem, the architecture, the technical approach, the stack, the implementation, the challenges, and the outcomes."
      />

      <Section>
        <ol className="grid gap-6">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <article
                className={cn(
                  card,
                  cardHover,
                  "group reveal grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12 lg:p-10",
                )}
              >
                <div className="flex flex-col">
                  <div className="flex items-center gap-4">
                    <IconTile name={project.icon} />
                    <div>
                      <p aria-hidden="true" className="font-mono text-xs text-fg-subtle">
                        {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <h2 className="mt-6 text-2xl font-semibold leading-tight tracking-tight text-fg dark:text-white sm:text-[1.75rem]">
                    <Link href={`/projects/${project.slug}/`} className={stretchedLink}>
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">{project.summary}</p>

                  <TagList items={project.stack.map((item) => item.name)} className="mt-6" />

                  <p
                    aria-hidden="true"
                    className="mt-auto flex items-center gap-1.5 pt-8 text-sm font-medium text-accent transition-colors group-hover:text-fg dark:text-white"
                  >
                    Read case study
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </p>
                </div>

                <div className="rounded-xl border border-line bg-canvas/50 p-5 sm:p-6">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fg-subtle">
                    What it covers
                  </p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {project.covers.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-snug text-fg-muted">
                        <Check className="mt-0.5 size-4 shrink-0 text-cyan-300" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBanner />
    </>
  );
}
