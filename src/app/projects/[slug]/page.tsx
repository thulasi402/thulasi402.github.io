import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CircleCheck, Info } from "lucide-react";
import CaseSection, { CaseLayout, Prose, type PageSection } from "@/components/CaseSection";
import CtaBanner from "@/components/CtaBanner";
import { DiagramFigure } from "@/components/DiagramBlock";
import PageHeader from "@/components/PageHeader";
import { TagList } from "@/components/ui/Tag";
import { getDiagram } from "@/data/architecture";
import { getProject, projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { card, cardHover, stretchedLink } from "@/lib/styles";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}/`,
  });
}

const sections: PageSection[] = [
  { id: "problem", label: "Problem statement" },
  { id: "architecture", label: "Architecture" },
  { id: "approach", label: "Technical approach" },
  { id: "stack", label: "Technology stack" },
  { id: "implementation", label: "Implementation" },
  { id: "challenges", label: "Challenges" },
  { id: "outcomes", label: "Outcomes" },
];

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const diagram = getDiagram(project.diagramId);

  return (
    <>
      <PageHeader
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        breadcrumbs={[{ label: "Projects", href: "/projects/" }, { label: project.title }]}
      >
        <TagList items={project.stack.map((item) => item.name)} className="mt-8" />
        {project.note ? (
          <p className="mt-8 flex max-w-3xl gap-3 rounded-xl border border-violet-400/25 bg-violet-500/[0.08] px-4 py-3.5 text-sm leading-relaxed text-violet-100">
            <Info className="mt-0.5 size-4 shrink-0 text-violet-300" aria-hidden="true" />
            {project.note}
          </p>
        ) : null}
      </PageHeader>

      <CaseLayout sections={sections}>
        <CaseSection id="problem" number={1} title="Problem statement">
          <Prose paragraphs={project.problem} />
        </CaseSection>

        <CaseSection id="architecture" number={2} title="Architecture" wide>
          {diagram ? (
            <DiagramFigure diagram={diagram} detailsHref={`/architecture/#${diagram.id}`} />
          ) : (
            <p className="text-fg-muted">The architecture diagram for this project is not available yet.</p>
          )}
        </CaseSection>

        <CaseSection id="approach" number={3} title="Technical approach">
          <Prose paragraphs={project.approach} />
        </CaseSection>

        <CaseSection id="stack" number={4} title="Technology stack">
          <dl className={cn(card, "divide-y divide-white/[0.07] px-5 sm:px-7")}>
            {project.stack.map((item) => (
              <div key={item.name} className="grid gap-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-mono text-sm font-medium text-fg dark:text-white">{item.name}</dt>
                <dd className="text-sm leading-relaxed text-fg-muted">{item.role}</dd>
              </div>
            ))}
          </dl>
        </CaseSection>

        <CaseSection id="implementation" number={5} title="Implementation">
          <ul className="grid gap-3 md:grid-cols-2">
            {project.implementation.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-line bg-white/[0.02] p-4 text-sm leading-relaxed text-fg-muted"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection id="challenges" number={6} title="Challenges">
          <ol className="grid gap-4 md:grid-cols-2">
            {project.challenges.map((challenge, challengeIndex) => (
              <li key={challenge} className={cn(card, "p-5 sm:p-6")}>
                <span aria-hidden="true" className="font-mono text-xs text-amber-200/80">
                  {String(challengeIndex + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{challenge}</p>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection id="outcomes" number={7} title="Outcomes">
          <ul className="gradient-border grid gap-4 rounded-2xl p-6 sm:p-8">
            {project.outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-3 text-[15px] leading-relaxed text-fg">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-cyan-300" aria-hidden="true" />
                {outcome}
              </li>
            ))}
          </ul>
        </CaseSection>

        <nav aria-label="More case studies" className="grid gap-4 border-t border-white/[0.07] pt-12 sm:grid-cols-2 sm:pt-16">
          {previous ? (
            <div className={cn(card, cardHover, "group p-5 sm:p-6")}>
              <p className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                Previous
              </p>
              <Link
                href={`/projects/${previous.slug}/`}
                className={cn(stretchedLink, "mt-2 block text-base font-semibold text-fg dark:text-white")}
              >
                {previous.title}
              </Link>
            </div>
          ) : (
            <div className={cn(card, cardHover, "group p-5 sm:p-6")}>
              <p className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                Back to
              </p>
              <Link href="/projects/" className={cn(stretchedLink, "mt-2 block text-base font-semibold text-fg dark:text-white")}>
                All engineering projects
              </Link>
            </div>
          )}
          {next ? (
            <div className={cn(card, cardHover, "group p-5 text-right sm:p-6")}>
              <p className="flex items-center justify-end gap-2 font-mono text-xs text-fg-subtle">
                Next
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </p>
              <Link
                href={`/projects/${next.slug}/`}
                className={cn(stretchedLink, "mt-2 block text-base font-semibold text-fg dark:text-white")}
              >
                {next.title}
              </Link>
            </div>
          ) : (
            <div className={cn(card, cardHover, "group p-5 text-right sm:p-6")}>
              <p className="flex items-center justify-end gap-2 font-mono text-xs text-fg-subtle">
                Back to
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </p>
              <Link href="/projects/" className={cn(stretchedLink, "mt-2 block text-base font-semibold text-fg dark:text-white")}>
                All engineering projects
              </Link>
            </div>
          )}
        </nav>
      </CaseLayout>

      <CtaBanner />
    </>
  );
}
