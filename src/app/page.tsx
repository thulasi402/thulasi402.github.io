import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import ButtonLink from "@/components/ui/Button";
import type { IconName } from "@/components/ui/Icon";
import IconTile from "@/components/ui/IconTile";
import SectionHeading from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/Tag";
import { certifications } from "@/data/certifications";
import { products } from "@/data/products";
import { focusAreas, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/cn";
import { card, cardHover, stretchedLink } from "@/lib/styles";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
};

const completedCertifications = certifications.filter(
  (certification) => certification.visible && certification.status === "completed",
);

const more: { icon: IconName; title: string; description: string; href: string }[] = [
  {
    icon: "layers",
    title: "Professional experience",
    description: "My role as a DevOps Lead and the responsibilities that come with it.",
    href: "/experience/",
  },
  {
    icon: "waypoints",
    title: "Architecture showcase",
    description: "Diagrams with components, data flow, and infrastructure relationships.",
    href: "/architecture/",
  },
  {
    icon: "award",
    title: "Certifications",
    description:
      completedCertifications.length > 0
        ? completedCertifications.map((certification) => `${certification.name} (${certification.code})`).join(", ")
        : "Professional certifications.",
    href: "/certifications/",
  },
  {
    icon: "bookOpen",
    title: "GitHub and open source",
    description: "Engineering tools, automation scripts, infrastructure code, and documentation.",
    href: "/open-source/",
  },
];

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: site.url,
  jobTitle: profile.role,
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  sameAs: [profile.github, profile.linkedIn].filter(Boolean),
  knowsAbout: skillCategories.flatMap((category) => category.skills),
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

const arrow = (
  <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />
);

export default function HomePage() {
  return (
    <>
      <JsonLd data={person} />
      <JsonLd data={website} />

      <Hero />

      <Section id="explore" tone="raised">
        <SectionHeading
          eyebrow="What I do"
          title="Core areas of engineering work"
          description="The areas I work in as a DevOps Lead, from cloud foundations and Kubernetes platforms to delivery, observability, and cost."
          action={
            <ButtonLink href="/expertise/" variant="secondary" size="sm">
              Technical expertise
              {arrow}
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => (
            <li key={area.title} className={cn(card, "reveal flex flex-col p-6 sm:p-7")}>
              <IconTile name={area.icon} />
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-fg dark:text-white">{area.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{area.description}</p>
              <TagList items={area.tools} className="mt-auto pt-5" />
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Engineering projects"
          title="Case studies from platform work"
          description="Five case studies covering Azure and AKS operations, centralized logging, monitoring automation, infrastructure automation, and CI/CD modernization."
          action={
            <ButtonLink href="/projects/" variant="secondary" size="sm">
              All projects
              {arrow}
            </ButtonLink>
          }
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              className={cn(
                "reveal",
                index < 2 ? "lg:col-span-3" : "lg:col-span-2",
                index === projects.length - 1 && projects.length % 2 === 1 && "md:col-span-2",
              )}
            />
          ))}
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading
          eyebrow="Independent products"
          title="Products I am building"
          description="Four products I am developing independently, each aimed at a problem I know first-hand as a platform engineer. Every product page shows what is implemented, in development, and planned."
          action={
            <ButtonLink href="/products/" variant="secondary" size="sm">
              All products
              {arrow}
            </ButtonLink>
          }
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} className="reveal" />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="More"
          title="Explore further"
          description="Background, architecture, credentials, and code."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((item) => (
            <li key={item.href} className={cn(card, cardHover, "group reveal flex flex-col p-6")}>
              <IconTile name={item.icon} tone="violet" />
              <h3 className="mt-5 text-base font-semibold tracking-tight text-fg dark:text-white">
                <Link href={item.href} className={stretchedLink}>
                  {item.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.description}</p>
              <span aria-hidden="true" className="mt-auto block pt-6">
                <ArrowRight className="size-4 text-fg-subtle transition group-hover:translate-x-1 group-hover:text-fg dark:text-white" />
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
