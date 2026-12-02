import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  technologies: string[];
  problem: string;
}

export default function ProjectCard({
  id,
  title,
  category,
  technologies,
  problem
}: ProjectCardProps) {
  return (
    <Link href={`/projects#${id}`}>
      <div className="group h-full p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:bg-slate-800/70 hover:border-blue-500/50 transition-all cursor-pointer">
        <div className="mb-3">
          <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider rounded-full">
            {category}
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-blue-400 transition-colors">
          {title}
        </h3>

        <p className="text-slate-400 mb-4 line-clamp-3">
          {problem}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.slice(0, 4).map((tech, index) => (
            <span
              key={index}
              className="px-2.5 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-md"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="px-2.5 py-1 text-slate-500 text-xs">
              +{technologies.length - 4} more
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-blue-400 font-medium text-sm group-hover:gap-3 transition-all">
          View Details
          <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
}
