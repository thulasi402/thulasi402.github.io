import { ExternalLink, Github } from "lucide-react";

interface ProductCardProps {
  name: string;
  tagline: string;
  category: string;
  description: string;
  status: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
}

export default function ProductCard({
  name,
  tagline,
  category,
  description,
  status,
  technologies,
  demoUrl,
  githubUrl
}: ProductCardProps) {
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
    <div className="group h-full p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:bg-slate-800/70 hover:border-blue-500/50 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-2xl font-bold text-slate-100 mb-1 group-hover:text-blue-400 transition-colors">
            {name}
          </h3>
          <p className="text-slate-400 text-sm">{tagline}</p>
        </div>
        <span
          className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full border ${
            statusColors[status as keyof typeof statusColors]
          }`}
        >
          {statusLabels[status as keyof typeof statusLabels]}
        </span>
      </div>

      <p className="text-blue-400 text-sm font-medium mb-3">{category}</p>

      <p className="text-slate-300 mb-4 line-clamp-3">{description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {technologies.slice(0, 5).map((tech, index) => (
          <span
            key={index}
            className="px-2.5 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-md"
          >
            {tech}
          </span>
        ))}
        {technologies.length > 5 && (
          <span className="px-2.5 py-1 text-slate-500 text-xs">
            +{technologies.length - 5} more
          </span>
        )}
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-slate-700/50">
        {demoUrl ? (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
          >
            <ExternalLink size={16} />
            Demo
          </a>
        ) : (
          <span className="text-slate-500 text-sm">Demo: Coming Soon</span>
        )}

        {githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 text-sm font-medium transition-colors"
          >
            <Github size={16} />
            GitHub
          </a>
        ) : (
          <span className="text-slate-500 text-sm">GitHub: Private</span>
        )}
      </div>
    </div>
  );
}
