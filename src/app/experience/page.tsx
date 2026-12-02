import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import { experience } from "@/data/experience";
import { Briefcase, MapPin, Calendar } from "lucide-react";

export const metadata = {
  title: "Experience | Thulasi Reddy",
  description: "Professional experience in DevOps engineering, cloud infrastructure, and platform engineering."
};

export default function ExperiencePage() {
  return (
    <PageLayout>
      <section className="py-20 bg-slate-900 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Professional Experience"
            title="DevOps & Cloud Infrastructure"
            description={`${experience.summary.totalYears} in IT | ${experience.summary.devopsYears} in DevOps Engineering`}
          />

          {/* Current Role */}
          <div className="mb-12 p-8 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 backdrop-blur-sm border border-blue-500/30 rounded-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-100 mb-2">
                  {experience.current.title}
                </h2>
                <p className="text-xl text-blue-400 mb-3">{experience.current.company}</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-slate-400">
                  <Calendar size={18} />
                  <span>{experience.current.period}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin size={18} />
                  <span>{experience.current.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Briefcase size={18} />
                  <span>{experience.current.type}</span>
                </div>
              </div>
            </div>

            {/* Responsibilities by Category */}
            <div className="space-y-8">
              {experience.current.responsibilities.map((category, index) => (
                <div key={index}>
                  <h3 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-blue-500 rounded-full" />
                    {category.category}
                  </h3>
                  <ul className="space-y-3 ml-4">
                    {category.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-3 text-slate-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Areas */}
          <div>
            <h3 className="text-2xl font-bold text-slate-100 mb-6">Key Areas of Expertise</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {experience.summary.keyAreas.map((area, index) => (
                <div
                  key={index}
                  className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-lg hover:bg-slate-800/70 hover:border-blue-500/50 transition-all text-center"
                >
                  <p className="text-slate-200 font-semibold">{area}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
