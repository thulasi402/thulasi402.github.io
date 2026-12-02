import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import { CheckCircle2, AlertCircle, Target } from "lucide-react";

export const metadata = {
  title: "Projects | Thulasi Reddy",
  description: "Engineering projects and case studies in cloud infrastructure, Kubernetes, automation, and observability."
};

export default function ProjectsPage() {
  return (
    <PageLayout>
      <section className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Engineering Projects"
            title="Case Studies & Implementations"
            description="Real-world infrastructure engineering projects solving complex challenges in cloud platforms, Kubernetes, observability, and automation."
            centered
          />

          <div className="space-y-16">
            {projects.map((project, index) => (
              <div
                key={project.id}
                id={project.id}
                className="scroll-mt-24 p-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl"
              >
                {/* Header */}
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider rounded-full mb-3">
                    {project.category}
                  </span>
                  <h2 className="text-3xl font-bold text-slate-100 mb-4">
                    {project.title}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-lg border border-slate-600/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Problem */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
                    <AlertCircle className="text-blue-400" size={20} />
                    Problem Statement
                  </h3>
                  <p className="text-slate-300 leading-relaxed">{project.problem}</p>
                </div>

                {/* Approach */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
                    <Target className="text-blue-400" size={20} />
                    Technical Approach
                  </h3>
                  <p className="text-slate-300 leading-relaxed">{project.approach}</p>
                </div>

                {/* Implementation */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-100 mb-3">Implementation</h3>
                  <ul className="space-y-2">
                    {project.implementation.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-3 text-slate-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Challenges */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-100 mb-3">Challenges</h3>
                  <ul className="space-y-2">
                    {project.challenges.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-3 text-slate-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Outcomes */}
                <div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="text-green-400" size={20} />
                    Outcomes
                  </h3>
                  <ul className="space-y-2">
                    {project.outcomes.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-3 text-slate-300"
                      >
                        <CheckCircle2 className="text-green-400 flex-shrink-0" size={18} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {index < projects.length - 1 && (
                  <div className="mt-8 pt-8 border-t border-slate-700/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
