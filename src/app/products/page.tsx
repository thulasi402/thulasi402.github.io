import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import { products } from "@/data/products";
import { ExternalLink, Github, CheckCircle2, Clock } from "lucide-react";

export const metadata = {
  title: "Products | Thulasi Reddy",
  description: "Independent products built to solve infrastructure and platform engineering challenges."
};

export default function ProductsPage() {
  return (
    <PageLayout>
      <section className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Independent Products"
            title="Platform Engineering Solutions"
            description="Independently developing products that address real infrastructure and platform engineering challenges."
            centered
          />

          <div className="mb-12 p-6 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-slate-300 text-center">
              <strong className="text-blue-400">Note:</strong> These are independent products currently under development.
              Features are being implemented iteratively, and production releases are planned based on completion milestones.
            </p>
          </div>

          <div className="space-y-12">
            {products.map((product) => {
              const statusColors = {
                "in-development": "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
                "beta": "bg-blue-500/10 text-blue-400 border-blue-500/30",
                "production": "bg-green-500/10 text-green-400 border-green-500/30"
              };

              const statusLabels = {
                "in-development": "In Development",
                "beta": "Beta",
                "production": "Production"
              };

              return (
                <div
                  key={product.id}
                  className="p-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl"
                >
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-100 mb-2">
                        {product.name}
                      </h2>
                      <p className="text-xl text-slate-400 mb-3">{product.tagline}</p>
                      <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full">
                        {product.category}
                      </span>
                    </div>
                    <span
                      className={`mt-4 md:mt-0 inline-block px-4 py-2 text-sm font-semibold uppercase tracking-wider rounded-full border ${
                        statusColors[product.status as keyof typeof statusColors]
                      }`}
                    >
                      {statusLabels[product.status as keyof typeof statusLabels]}
                    </span>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {product.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-lg border border-slate-600/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 leading-relaxed mb-6">{product.description}</p>

                  {/* Problem & Solution */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg">
                      <h3 className="text-lg font-bold text-slate-100 mb-2">Problem</h3>
                      <p className="text-slate-300 text-sm">{product.problem}</p>
                    </div>
                    <div className="p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg">
                      <h3 className="text-lg font-bold text-slate-100 mb-2">Solution</h3>
                      <p className="text-slate-300 text-sm">{product.solution}</p>
                    </div>
                  </div>

                  {/* Scope */}
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-slate-100 mb-3">Scope</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {product.scope.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 p-2 bg-slate-900/30 rounded text-slate-300 text-sm"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-100 mb-3 flex items-center gap-2">
                        <CheckCircle2 className="text-green-400" size={20} />
                        Implemented Features
                      </h3>
                      <ul className="space-y-2">
                        {product.features.implemented.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-slate-300 text-sm"
                          >
                            <CheckCircle2 className="text-green-400 flex-shrink-0 mt-0.5" size={16} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-100 mb-3 flex items-center gap-2">
                        <Clock className="text-yellow-400" size={20} />
                        Planned Features
                      </h3>
                      <ul className="space-y-2">
                        {product.features.planned.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-slate-400 text-sm"
                          >
                            <Clock className="text-yellow-400 flex-shrink-0 mt-0.5" size={16} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-700/30">
                    {product.demoUrl ? (
                      <a
                        href={product.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                      >
                        <ExternalLink size={18} />
                        View Demo
                      </a>
                    ) : (
                      <span className="px-4 py-2 bg-slate-700/50 text-slate-500 rounded-lg">
                        Demo: Coming Soon
                      </span>
                    )}

                    {product.githubUrl ? (
                      <a
                        href={product.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium rounded-lg transition-colors"
                      >
                        <Github size={18} />
                        GitHub
                      </a>
                    ) : (
                      <span className="px-4 py-2 bg-slate-700/50 text-slate-500 rounded-lg">
                        GitHub: Private Repository
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
