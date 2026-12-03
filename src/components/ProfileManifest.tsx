import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { products } from "@/data/products";
import { profile } from "@/data/profile";

interface Line {
  indent: number;
  name?: string;
  value?: string;
  item?: string;
}

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Everything here is read from the data files, so the manifest never drifts from the rest of the site.
const lines: Line[] = [
  { indent: 0, name: "apiVersion", value: "platform.engineering/v1" },
  { indent: 0, name: "kind", value: profile.role.replace(/\s+/g, "") },
  { indent: 0, name: "metadata" },
  { indent: 1, name: "name", value: slug(profile.name) },
  { indent: 1, name: "location", value: profile.location },
  { indent: 0, name: "spec" },
  { indent: 1, name: "experience" },
  { indent: 2, name: "it", value: `${profile.experienceYears.it} years` },
  { indent: 2, name: "devops", value: `${profile.experienceYears.devops} years` },
  { indent: 1, name: "platforms" },
  { indent: 2, item: "Microsoft Azure" },
  { indent: 2, item: "Kubernetes (AKS)" },
  { indent: 1, name: "practices" },
  { indent: 2, item: "Infrastructure as Code" },
  { indent: 2, item: "CI/CD and GitOps" },
  { indent: 2, item: "Observability" },
  { indent: 2, item: "Cloud Cost Optimization" },
  { indent: 1, name: "building" },
  ...products.map((product) => ({ indent: 2, item: product.name })),
];

const description = `Profile summary written as a YAML manifest: ${profile.role}, ${profile.location}. ${profile.experienceYears.it} years in IT and ${profile.experienceYears.devops} years in DevOps. Platforms: Microsoft Azure and Kubernetes. Building: ${products.map((product) => product.name).join(", ")}.`;

export default function ProfileManifest() {
  return (
    <div className="relative w-full max-w-xl animate-fade-up [animation-delay:140ms] lg:justify-self-end">
      {/* Profile picture - desktop, positioned above the manifest */}
      <div className="mb-6 hidden justify-center lg:flex">
        <div className="relative">
          <div className="profile-glow absolute inset-0 rounded-full" />
          <Image
            src="/profile.jpg"
            alt={profile.name}
            width={180}
            height={180}
            className="relative size-44 rounded-full border-4 border-surface-2 object-cover shadow-2xl ring-2 ring-accent/20"
            priority
          />
          <div className="absolute -bottom-1 -right-1 flex size-11 items-center justify-center rounded-full border-2 border-surface bg-accent text-white shadow-lg">
            <Icon name="cloud" className="size-5" />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-[3rem] bg-linear-to-tr from-blue-600/15 via-cyan-400/8 to-violet-500/12 blur-3xl dark:from-blue-600/25 dark:via-cyan-400/10 dark:to-violet-500/20"
      />
      <div
        role="img"
        aria-label={description}
        className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-xl dark:gradient-border dark:border-0 dark:shadow-[0_40px_90px_-40px_rgb(2_6_23)]"
      >
        <div className="flex items-center gap-2 border-b border-black/[0.06] bg-black/[0.02] px-4 py-3 dark:border-white/[0.07] dark:bg-white/[0.025]">
          <span className="size-2.5 rounded-full bg-black/10 dark:bg-white/15" />
          <span className="size-2.5 rounded-full bg-black/10 dark:bg-white/15" />
          <span className="size-2.5 rounded-full bg-black/10 dark:bg-white/15" />
          <span className="ml-3 font-mono text-xs text-fg-muted">{slug(profile.name)}.yaml</span>
          <span className="ml-auto rounded border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
            yaml
          </span>
        </div>

        <ol className="py-4 font-mono text-[12.5px] leading-[1.7rem] sm:text-[13.5px]">
          {lines.map((line, index) => (
            <li key={index} className="flex px-4">
              <span className="w-6 shrink-0 select-none text-right text-fg-subtle/50">{index + 1}</span>
              <span className="whitespace-pre pl-4" style={{ marginLeft: `${line.indent * 1.15}rem` }}>
                {line.item ? (
                  <>
                    <span className="text-fg-subtle">- </span>
                    <span className="text-cyan-600 dark:text-cyan-200">{line.item}</span>
                  </>
                ) : (
                  <>
                    <span className="text-blue-600 dark:text-blue-300">{line.name}</span>
                    <span className="text-fg-subtle">:</span>
                    {line.value ? <span className="text-slate-700 dark:text-slate-100"> {line.value}</span> : null}
                  </>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
