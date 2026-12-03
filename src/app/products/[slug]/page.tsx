import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Image as ImageIcon, MonitorPlay } from "lucide-react";
import CaseSection, { CaseLayout, Prose, type PageSection } from "@/components/CaseSection";
import CtaBanner from "@/components/CtaBanner";
import { DiagramFigure } from "@/components/DiagramBlock";
import FeatureLegend from "@/components/FeatureLegend";
import PageHeader from "@/components/PageHeader";
import { FeatureStatusBadge, StageBadge } from "@/components/StatusBadge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import ButtonLink from "@/components/ui/Button";
import { TagList } from "@/components/ui/Tag";
import { getDiagram } from "@/data/architecture";
import { featureStatusLabels, getProduct, products, type FeatureStatus } from "@/data/products";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { card, cardHover, stretchedLink } from "@/lib/styles";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  return pageMetadata({
    title: `${product.name}: ${product.category}`,
    description: `${product.positioning} An independent product in development by Thulasi Reddy.`,
    path: `/products/${product.slug}/`,
  });
}

const sections: PageSection[] = [
  { id: "overview", label: "Product overview" },
  { id: "problem", label: "Problem being solved" },
  { id: "architecture", label: "Architecture" },
  { id: "stack", label: "Technology stack" },
  { id: "features", label: "Feature status" },
  { id: "screenshots", label: "Screenshots" },
  { id: "links", label: "Demo and source" },
];

const statusOrder: FeatureStatus[] = ["implemented", "in-development", "planned"];

const placeholderFrames = [1, 2, 3];

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const index = products.indexOf(product);
  const previous = products[index - 1];
  const next = products[index + 1];
  const diagram = getDiagram(product.diagramId);

  const counts = statusOrder.map((status) => ({
    status,
    count: product.features.filter((feature) => feature.status === status).length,
  }));

  return (
    <>
      <PageHeader
        eyebrow={product.category}
        title={product.name}
        description={product.positioning}
        breadcrumbs={[{ label: "Products", href: "/products/" }, { label: product.name }]}
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <StageBadge stage={product.stage} />
          <span className="text-sm text-fg-subtle">Independent product by Thulasi Reddy</span>
        </div>
      </PageHeader>

      <CaseLayout sections={sections}>
        <CaseSection id="overview" number={1} title="Product overview">
          <Prose paragraphs={product.overview} />
        </CaseSection>

        <CaseSection id="problem" number={2} title="Problem being solved">
          <Prose paragraphs={product.problem} />
        </CaseSection>

        <CaseSection id="architecture" number={3} title="Architecture" wide>
          {diagram ? (
            <DiagramFigure diagram={diagram} detailsHref={`/architecture/#${diagram.id}`} />
          ) : (
            <p className="text-fg-muted">The architecture diagram for this product is not available yet.</p>
          )}
        </CaseSection>

        <CaseSection id="stack" number={4} title="Technology stack">
          <div className="grid gap-5 md:grid-cols-2">
            <div className={cn(card, "p-6 sm:p-7")}>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
                {product.targets.label}
              </h3>
              <TagList items={product.targets.items} className="mt-5" />
            </div>

            <div className={cn(card, "p-6 sm:p-7")}>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">Built with</h3>
              {product.stack.length > 0 ? (
                <dl className="mt-4 divide-y divide-white/[0.07]">
                  {product.stack.map((item) => (
                    <div key={item.name} className="py-3">
                      <dt className="font-mono text-sm font-medium text-fg dark:text-white">{item.name}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-fg-muted">{item.role}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-5 rounded-lg border border-dashed border-line-strong px-4 py-3.5 text-sm leading-relaxed text-fg-subtle">
                  The implementation stack will be published as the product moves toward its first release.
                </p>
              )}
            </div>
          </div>
        </CaseSection>

        <CaseSection id="features" number={5} title="Feature status">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-fg-subtle">
            {counts.map(({ status, count }) => (
              <li key={status}>
                <span className="text-sm font-semibold text-fg dark:text-white">{count}</span> {featureStatusLabels[status].toLowerCase()}
              </li>
            ))}
          </ul>

          <ul className={cn(card, "mt-6 divide-y divide-white/[0.07] px-5 sm:px-7")}>
            {product.features.map((feature) => (
              <li
                key={feature.name}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div>
                  <p className="text-[15px] font-medium text-fg dark:text-white">{feature.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">{feature.description}</p>
                </div>
                <FeatureStatusBadge status={feature.status} className="w-fit" />
              </li>
            ))}
          </ul>

          <FeatureLegend className="mt-6" />
        </CaseSection>

        <CaseSection id="screenshots" number={6} title="Screenshots">
          {product.screenshots.length > 0 ? (
            <ul className="grid gap-5 md:grid-cols-2">
              {product.screenshots.map((screenshot) => (
                <li key={screenshot.src}>
                  <figure className={cn(card, "overflow-hidden")}>
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={screenshot.width}
                      height={screenshot.height}
                      className="h-auto w-full"
                    />
                    <figcaption className="border-t border-white/[0.07] px-5 py-3.5 text-sm text-fg-muted">
                      {screenshot.caption}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <ul className="grid gap-4 sm:grid-cols-3">
                {placeholderFrames.map((frame) => (
                  <li
                    key={frame}
                    className="overflow-hidden rounded-xl border border-dashed border-line-strong bg-white/[0.015]"
                  >
                    <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-dashed border-line-strong px-3 py-2.5">
                      <span className="size-2 rounded-full bg-white/10" />
                      <span className="size-2 rounded-full bg-white/10" />
                      <span className="size-2 rounded-full bg-white/10" />
                    </div>
                    <div className="grid aspect-[16/10] place-items-center">
                      <div className="flex flex-col items-center gap-2.5 text-fg-subtle">
                        <ImageIcon className="size-6" aria-hidden="true" />
                        <p className="font-mono text-[11px]">Screenshot {frame}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-fg-subtle">
                Screenshots will be added here as the product interface takes shape.
              </p>
            </>
          )}
        </CaseSection>

        <CaseSection id="links" number={7} title="Demo and source">
          <div className="grid gap-5 md:grid-cols-2">
            <div className={cn(card, "flex flex-col p-6 sm:p-7")}>
              <MonitorPlay className="size-6 text-cyan-300" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-fg dark:text-white">Live demo</h3>
              {product.demoUrl ? (
                <>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">Try {product.name} in the browser.</p>
                  <div className="mt-auto pt-6">
                    <ButtonLink href={product.demoUrl} external size="sm">
                      Open demo
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  There is no public demo yet. A link will be added here when one is available.
                </p>
              )}
            </div>

            <div className={cn(card, "flex flex-col p-6 sm:p-7")}>
              <GitHubIcon className="size-6 text-cyan-300" />
              <h3 className="mt-4 text-lg font-semibold text-fg dark:text-white">Source code</h3>
              {product.repoUrl ? (
                <>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">Browse the repository on GitHub.</p>
                  <div className="mt-auto pt-6">
                    <ButtonLink href={product.repoUrl} external variant="secondary" size="sm">
                      View on GitHub
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  The repository is not public yet. A link will be added here when it is.
                </p>
              )}
            </div>
          </div>
        </CaseSection>

        <nav aria-label="More products" className="grid gap-4 border-t border-white/[0.07] pt-12 sm:grid-cols-2 sm:pt-16">
          {previous ? (
            <div className={cn(card, cardHover, "group p-5 sm:p-6")}>
              <p className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                Previous
              </p>
              <Link
                href={`/products/${previous.slug}/`}
                className={cn(stretchedLink, "mt-2 block text-base font-semibold text-fg dark:text-white")}
              >
                {previous.name}
              </Link>
            </div>
          ) : (
            <div className={cn(card, cardHover, "group p-5 sm:p-6")}>
              <p className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                Back to
              </p>
              <Link href="/products/" className={cn(stretchedLink, "mt-2 block text-base font-semibold text-fg dark:text-white")}>
                All products
              </Link>
            </div>
          )}
          <div className={cn(card, cardHover, "group p-5 text-right sm:p-6")}>
            <p className="flex items-center justify-end gap-2 font-mono text-xs text-fg-subtle">
              {next ? "Next" : "Back to"}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </p>
            <Link
              href={next ? `/products/${next.slug}/` : "/products/"}
              className={cn(stretchedLink, "mt-2 block text-base font-semibold text-fg dark:text-white")}
            >
              {next ? next.name : "All products"}
            </Link>
          </div>
        </nav>
      </CaseLayout>

      <CtaBanner />
    </>
  );
}
