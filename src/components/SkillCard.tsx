import * as Icons from "lucide-react";

interface SkillCardProps {
  name: string;
  icon: string;
  skills: string[];
}

export default function SkillCard({ name, icon, skills }: SkillCardProps) {
  // Get the icon component dynamically
  const IconComponent = (Icons as any)[icon as keyof typeof Icons] || Icons.Box;

  return (
    <div className="group p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:bg-slate-800/70 hover:border-blue-500/50 transition-all">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
          <IconComponent className="text-blue-400" size={24} />
        </div>
        <h3 className="text-xl font-semibold text-slate-100">{name}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1.5 bg-slate-700/50 text-slate-300 text-sm rounded-lg border border-slate-600/50 hover:border-blue-500/50 hover:text-blue-400 transition-all"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
