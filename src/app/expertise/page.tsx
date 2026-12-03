import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import SkillCard from "@/components/SkillCard";
import Icon from "@/components/ui/Icon";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Technical Expertise",
  description:
    "Technical expertise of Thulasi Reddy across cloud, containers, infrastructure as code, CI/CD and GitOps, observability, messaging, and FinOps.",
  path: "/expertise/",
});

const total = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);

// Bento layout on large screens: 3 + 3, then 2 + 2 + 2, then 2 + 4. Each card also says how many
// columns its skills get, so wide cards do not stretch a short list.
const layout: { span: string; columns: 2 | 3 | 4 }[] = [
  { span: "lg:col-span-3", columns: 3 },
  { span: "lg:col-span-3", columns: 3 },
  { span: "lg:col-span-2", columns: 2 },
  { span: "lg:col-span-2", columns: 2 },
  { span: "lg:col-span-2", columns: 2 },
  { span: "lg:col-span-2", columns: 2 },
  { span: "lg:col-span-4", columns: 4 },
];

export default function ExpertisePage() {
  return (
    <>
      <PageHeader
        eyebrow="Expertise"
        title="Technical expertise"
        description="The technologies I work with, grouped by the part they play in a platform, and linked to the work where they are applied."
      >
        <nav aria-label="Skill categories" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {skillCategories.map((category) => (
              <li key={category.id}>
                <a
                  href={`#${category.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-2 text-sm text-fg-muted transition-colors hover:border-accent/50 hover:text-fg dark:text-white"
                >
                  <Icon name={category.icon} className="size-4 text-accent" />
                  {category.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-xs text-fg-subtle">
            {total} technologies across {skillCategories.length} categories
          </p>
        </nav>
      </PageHeader>

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.id}
              category={category}
              columns={layout[index % layout.length].columns}
              className={cn(
                layout[index % layout.length].span,
                index === skillCategories.length - 1 && skillCategories.length % 2 === 1 && "md:col-span-2",
              )}
            />
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
