import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { contactNavItem, navigation, site } from "@/data/site";

// Required for metadata routes when the site is built with `output: "export"`.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const sections = [...navigation.map((item) => item.href), contactNavItem.href];
  const details = [
    ...projects.map((project) => `/projects/${project.slug}/`),
    ...products.map((product) => `/products/${product.slug}/`),
  ];

  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    ...sections.map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...details.map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
