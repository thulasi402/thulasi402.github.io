import Link from "next/link";
import { ArrowRight, ExternalLink, FolderGit2 } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import ButtonLink from "@/components/ui/Button";
import IconTile from "@/components/ui/IconTile";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag, { TagList } from "@/components/ui/Tag";
import { profile } from "@/data/profile";
import { repositories, repositoryCategories } from "@/data/repositories";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { card, cardHover, stretchedLink } from "@/lib/styles";

export const metadata = pageMetadata({
  title: "GitHub & Open Source",
  description:
    "GitHub and open source work by Thulasi Reddy: engineering tools, automation scripts, infrastructure code, and technical documentation.",
  path: "/open-source/",
});

const repositoriesUrl = `${profile.github}?tab=repositories`;

export default function OpenSourcePage() {
  return (
    <>
      <PageHeader
        eyebrow="GitHub & open source"
        title="GitHub and open source"
        description="Engineering tools, automation scripts, infrastructure code, and technical documentation. Work is published on GitHub as it becomes ready to share."
      />

      <Section>
        <div className="gradient-border relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-28 size-80 rounded-full bg-blue-500/15 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-line-strong bg-white/[0.05] text-fg dark:text-white">
                <GitHubIcon className="size-8" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">GitHub profile</p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-fg dark:text-white sm:text-3xl">
                  @{profile.githubHandle}
                </h2>
                <p className="mt-1 font-mono text-sm text-fg-muted">{profile.github.replace("https://", "")}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={profile.github} external>
                View profile
                <ExternalLink className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={repositoriesUrl} external variant="secondary">
                Repositories
                <ExternalLink className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading
          eyebrow="Featured"
          title="Featured repositories"
          description="A curated set of public repositories."
        />

        {repositories.length > 0 ? (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {repositories.map((repository) => (
              <li key={repository.url} className={cn(card, cardHover, "group flex flex-col p-6")}>
                <div className="flex items-center justify-between gap-3">
                  <FolderGit2 className="size-5 text-accent" aria-hidden="true" />
                  <Tag>{repository.category}</Tag>
                </div>
                <h3 className="mt-5 font-mono text-base font-semibold text-fg dark:text-white">
                  <a
                    href={repository.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={stretchedLink}
                  >
                    {repository.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{repository.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-6">
                  {repository.language ? (
                    <span className="flex items-center gap-1.5 text-xs text-fg-muted">
                      <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                      {repository.language}
                    </span>
                  ) : null}
                  {repository.topics ? <TagList items={repository.topics} /> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-12 flex flex-col items-center rounded-2xl border border-dashed border-line-strong px-6 py-14 text-center">
            <span className="grid size-12 place-items-center rounded-xl border border-line bg-white/[0.03] text-fg-subtle">
              <FolderGit2 className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-fg dark:text-white">Featured repositories are on the way</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted">
              Repositories will be featured here as projects are published. Until then, the GitHub profile shows
              everything that is currently public.
            </p>
            <ButtonLink href={repositoriesUrl} external variant="secondary" size="sm" className="mt-6">
              <GitHubIcon className="size-4" />
              Browse repositories on GitHub
            </ButtonLink>
          </div>
        )}
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Focus"
          title="What I publish"
          description="The kinds of work this section is organized around, with the related work on this site."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {repositoryCategories.map((category) => {
            const count = repositories.filter((repository) => repository.category === category.name).length;
            return (
              <li key={category.name} className={cn(card, "reveal flex flex-col p-6")}>
                <div className="flex items-center justify-between gap-3">
                  <IconTile name={category.icon} />
                  {count > 0 ? (
                    <span className="font-mono text-xs text-fg-subtle">
                      {count} {count === 1 ? "repository" : "repositories"}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-fg dark:text-white">{category.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{category.description}</p>
                {category.related ? (
                  <div className="mt-auto pt-6">
                    <p className="text-xs font-medium text-fg-subtle">Related on this site</p>
                    <Link
                      href={category.related.href}
                      className="group mt-1.5 inline-flex items-center gap-1.5 text-sm text-accent transition-colors hover:text-fg dark:text-white"
                    >
                      {category.related.label}
                      <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
