import Link from "next/link";
import { ArrowRight } from "lucide-react";
import IconTile from "@/components/ui/IconTile";
import { getProduct } from "@/data/products";
import { getProject } from "@/data/projects";
import type { SkillCategory } from "@/data/skills";
import { cn } from "@/lib/cn";
import { card } from "@/lib/styles";

interface SkillCardProps {
  category: SkillCategory;
  className?: string;
  /** Columns the skills are laid out in on large screens; use more when the card is wide. */
  columns?: 2 | 3 | 4;
}

const columnClasses = { 2: "", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

export default function SkillCard({ category, className, columns = 2 }: SkillCardProps) {
  const count = category.skills.length;

  const links = [
    ...category.appliedIn.flatMap((slug) => {
      const project = getProject(slug);
      return project ? [{ label: project.title, href: `/projects/${project.slug}/` }] : [];
    }),
    ...(category.relatedProducts ?? []).flatMap((slug) => {
      const product = getProduct(slug);
      return product ? [{ label: product.name, href: `/products/${product.slug}/` }] : [];
    }),
  ];

  return (
    // The anchor target is the wrapper: the card inside moves while it animates in, which would
    // otherwise throw off where a link to this category lands.
    <div id={category.id} className={className}>
      <article className={cn(card, "reveal flex h-full flex-col p-6 sm:p-7")}>
        <div className="flex items-center gap-4">
          <IconTile name={category.icon} />
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-fg dark:text-white">{category.name}</h2>
            <p className="mt-0.5 font-mono text-xs text-fg-subtle">
              {count} {count === 1 ? "technology" : "technologies"}
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-fg-muted">{category.summary}</p>

        <ul className={cn("mt-5 grid gap-2 sm:grid-cols-2", columnClasses[columns])}>
          {category.skills.map((skill) => (
            <li
              key={skill}
              className="flex items-center gap-2.5 rounded-lg border border-line bg-white/[0.025] px-3 py-2.5 text-sm text-fg"
            >
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
              {skill}
            </li>
          ))}
        </ul>

        {links.length > 0 ? (
          <div className="mt-auto pt-6">
            <div className="border-t border-white/[0.07] pt-4">
              <p className="text-xs font-medium text-fg-subtle">Applied in</p>
              <ul className="mt-2.5 flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-accent transition-colors hover:text-fg dark:text-white"
                    >
                      {link.label}
                      <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </article>
    </div>
  );
}
