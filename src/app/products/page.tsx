import CtaBanner from "@/components/CtaBanner";
import FeatureLegend from "@/components/FeatureLegend";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import Section from "@/components/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Independent Products",
  description:
    "Products Thulasi Reddy is developing independently: DBShift, KubeSave, Multi-Cloud Cost Optimization, and Uptime Monitoring, with the status of every feature.",
  path: "/products/",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Independent products"
        title="Products I am building"
        description="Four products I am developing independently, outside my role as a DevOps Lead. Each one addresses a problem I know first-hand from platform engineering."
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} as="h2" className="reveal" />
          ))}
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading
          eyebrow="Status"
          title="How feature status is reported"
          description="These products are in development. Every product page lists its features with one of three statuses, so it is always clear what exists today and what does not."
        />
        <FeatureLegend className="mt-10" />
      </Section>

      <div className="pt-20 sm:pt-24">
        <CtaBanner />
      </div>
    </>
  );
}
