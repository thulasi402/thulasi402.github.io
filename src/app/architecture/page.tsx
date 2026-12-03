import CtaBanner from "@/components/CtaBanner";
import DiagramBlock, { DiagramKindBadge } from "@/components/DiagramBlock";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { diagramGroups, diagramKinds, diagrams, type DiagramKind } from "@/data/architecture";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Architecture & Case Studies",
  description:
    "Architecture diagrams by Thulasi Reddy: Azure private AKS platform, GitHub Actions and ArgoCD GitOps pipeline, ELK centralized logging, RabbitMQ monitoring automation, multi-cloud cost optimization, and DBShift.",
  path: "/architecture/",
});

const kinds = Object.keys(diagramKinds) as DiagramKind[];

export default function ArchitecturePage() {
  return (
    <>
      <PageHeader
        eyebrow="Architecture & case studies"
        title="Architecture showcase"
        description="How the platforms and products on this site fit together. Every diagram comes with its components, data flow, and infrastructure relationships."
      >
        <nav aria-label="Diagrams" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {diagrams.map((diagram, index) => (
              <li key={diagram.id}>
                <a
                  href={`#${diagram.id}`}
                  className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-3.5 py-2 text-sm text-fg-muted transition-colors hover:border-accent/50 hover:text-fg dark:text-white"
                >
                  <span aria-hidden="true" className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {diagram.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <dl className="mt-10 grid gap-4 border-t border-white/[0.07] pt-8 sm:grid-cols-3">
          {kinds.map((kind) => (
            <div key={kind}>
              <dt>
                <DiagramKindBadge kind={kind} />
              </dt>
              <dd className="mt-2.5 text-sm leading-relaxed text-fg-subtle">{diagramKinds[kind].description}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      {diagramGroups.map((group, groupIndex) => (
        <Section key={group.name} tone={groupIndex % 2 === 1 ? "raised" : "plain"}>
          <SectionHeading eyebrow={`Part ${groupIndex + 1}`} title={group.name} description={group.description} />
          <div className="mt-12 grid grid-cols-1 gap-8">
            {diagrams.map((diagram, index) =>
              diagram.group === group.name ? <DiagramBlock key={diagram.id} diagram={diagram} index={index} /> : null,
            )}
          </div>
        </Section>
      ))}

      <div className="pt-20 sm:pt-24">
        <CtaBanner />
      </div>
    </>
  );
}
