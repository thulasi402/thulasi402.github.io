import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import SkillCard from "@/components/SkillCard";
import { skillCategories } from "@/data/skills";

export const metadata = {
  title: "Technical Expertise | Thulasi Reddy",
  description: "Technical skills and expertise in cloud platforms, Kubernetes, DevOps tools, and infrastructure automation."
};

export default function ExpertisePage() {
  return (
    <PageLayout>
      <section className="py-20 bg-slate-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Technical Expertise"
            title="Technologies & Platforms"
            description="Comprehensive expertise across cloud platforms, container orchestration, infrastructure automation, and observability."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <SkillCard
                key={index}
                name={category.name}
                icon={category.icon}
                skills={category.skills}
              />
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
