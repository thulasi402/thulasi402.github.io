import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import { certifications } from "@/data/skills";
import { Award, ExternalLink, Clock } from "lucide-react";

export const metadata = {
  title: "Certifications | Thulasi Reddy",
  description: "Professional certifications in Microsoft Azure and DevOps engineering."
};

export default function CertificationsPage() {
  const completed = certifications.filter((cert) => cert.status === "completed");
  const planned = certifications.filter((cert) => cert.status === "planned");

  return (
    <PageLayout>
      <section className="py-20 bg-slate-900 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Professional Certifications"
            title="Validated Expertise"
            description="Industry-recognized certifications demonstrating cloud and DevOps engineering expertise."
            centered
          />

          {/* Completed Certifications */}
          {completed.length > 0 && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-2">
                <Award className="text-blue-400" size={28} />
                Completed Certifications
              </h3>
              <div className="grid grid-cols-1 gap-6">
                {completed.map((cert, index) => (
                  <div
                    key={index}
                    className="p-6 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 backdrop-blur-sm border border-blue-500/30 rounded-xl hover:border-blue-500/50 transition-all"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="mb-4 md:mb-0">
                        <h4 className="text-2xl font-bold text-slate-100 mb-2">
                          {cert.name}
                        </h4>
                        <div className="flex items-center gap-4 text-slate-400">
                          <span className="font-mono text-blue-400 font-semibold">
                            {cert.code}
                          </span>
                          <span>•</span>
                          <span>{cert.issuer}</span>
                          {cert.year && (
                            <>
                              <span>•</span>
                              <span>{cert.year}</span>
                            </>
                          )}
                        </div>
                      </div>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                        >
                          View Credential
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Planned Certifications */}
          {planned.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-2">
                <Clock className="text-yellow-400" size={28} />
                In Preparation
              </h3>
              <div className="grid grid-cols-1 gap-6">
                {planned.map((cert, index) => (
                  <div
                    key={index}
                    className="p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-slate-100 mb-2">
                          {cert.name}
                        </h4>
                        <div className="flex items-center gap-4 text-slate-400">
                          <span className="font-mono text-yellow-400 font-semibold">
                            {cert.code}
                          </span>
                          <span>•</span>
                          <span>{cert.issuer}</span>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-yellow-500/10 text-yellow-400 text-sm font-semibold uppercase tracking-wider rounded-full border border-yellow-500/30">
                        In Progress
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Additional Information */}
          <div className="mt-12 p-6 bg-slate-800/30 border border-slate-700/30 rounded-xl">
            <h3 className="text-xl font-bold text-slate-100 mb-3">Continuous Learning</h3>
            <p className="text-slate-300 leading-relaxed">
              I am committed to continuous professional development and staying current with the latest
              technologies and best practices in cloud infrastructure, DevOps, and platform engineering.
              Professional certifications validate hands-on expertise and demonstrate commitment to
              maintaining industry-standard knowledge.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
