import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import { profile } from "@/data/profile";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "About | Thulasi Reddy",
  description: "Learn about Thulasi Reddy's DevOps engineering journey, expertise, and professional background."
};

export default function AboutPage() {
  return (
    <PageLayout>
      <section className="py-20 bg-slate-900 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="About Me"
            title="DevOps & Cloud Infrastructure Engineering"
            description="Building, automating, and operating reliable cloud platforms at scale."
          />

          {/* Journey */}
          <div className="mb-12 p-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl">
            <h3 className="text-2xl font-bold text-slate-100 mb-4">My Journey</h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {profile.about.journey}
            </p>
          </div>

          {/* Core Expertise */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-slate-100 mb-6">Core Expertise</h3>
            <div className="grid grid-cols-1 gap-4">
              {profile.about.expertise.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-slate-800/30 border border-slate-700/30 rounded-lg hover:bg-slate-800/50 hover:border-blue-500/30 transition-all"
                >
                  <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-0.5" size={20} />
                  <p className="text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Independent Products */}
          <div className="mb-12 p-8 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 backdrop-blur-sm border border-blue-500/20 rounded-xl">
            <h3 className="text-2xl font-bold text-slate-100 mb-4">
              Independent Product Development
            </h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {profile.about.products}
            </p>
          </div>

          {/* Leadership */}
          <div className="p-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl">
            <h3 className="text-2xl font-bold text-slate-100 mb-4">Engineering Leadership</h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {profile.about.leadership}
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
