import type { IconName } from "@/components/ui/Icon";
import type { StackItem } from "@/data/projects";

/**
 * implemented    - built and working today
 * in-development - actively being built, not finished
 * planned        - on the roadmap, not started
 */
export type FeatureStatus = "implemented" | "in-development" | "planned";

export type ProductStage = "in-development" | "preview" | "released";

export interface ProductFeature {
  name: string;
  description: string;
  status: FeatureStatus;
}

export interface ProductScreenshot {
  /** Path under /public, for example "/products/dbshift/overview.png". */
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  positioning: string;
  icon: IconName;
  stage: ProductStage;
  overview: string[];
  problem: string[];
  /** What the product works with. Taken from the product scope. */
  targets: { label: string; items: string[] };
  /** Languages, frameworks, and services the product is built with. Leave empty until you want to publish it. */
  stack: StackItem[];
  features: ProductFeature[];
  /** Leave empty to show placeholder frames. */
  screenshots: ProductScreenshot[];
  /** Leave empty until a public demo exists. */
  demoUrl: string;
  /** Leave empty until the source is public. */
  repoUrl: string;
  /** Id of the conceptual diagram in architecture.ts. */
  diagramId: string;
}

// Every feature starts as "in-development". Change a status to "implemented" only once that
// feature works, and to "planned" if work on it has not started.
export const products: Product[] = [
  {
    slug: "dbshift",
    name: "DBShift",
    category: "Database and Storage Migration Platform",
    positioning: "Simplifying database and storage migration across different platforms.",
    icon: "arrowLeftRight",
    stage: "in-development",
    overview: [
      "DBShift is a database and storage migration platform I am developing independently. Its goal is to make moving data between platforms a consistent, repeatable operation instead of a one-off project.",
      "The scope covers relational databases, Elasticsearch, and object storage, so the same tool can handle the different kinds of data a platform team is asked to move.",
    ],
    problem: [
      "Every database engine and storage platform has its own tooling, formats, and failure modes. A migration usually means assembling a different set of scripts and runbooks for each source and target.",
      "That makes migrations slow to prepare, hard to repeat, and dependent on whoever wrote the scripts last time.",
    ],
    targets: {
      label: "Migration sources and targets",
      items: [
        "MySQL",
        "PostgreSQL",
        "Microsoft SQL Server",
        "Elasticsearch",
        "Azure Storage",
        "Amazon S3",
        "MinIO",
      ],
    },
    stack: [],
    features: [
      { name: "MySQL migration", description: "Moving MySQL databases between platforms.", status: "in-development" },
      {
        name: "PostgreSQL migration",
        description: "Moving PostgreSQL databases between platforms.",
        status: "in-development",
      },
      {
        name: "Microsoft SQL Server migration",
        description: "Moving SQL Server databases between platforms.",
        status: "in-development",
      },
      {
        name: "Elasticsearch migration",
        description: "Moving Elasticsearch data between clusters.",
        status: "in-development",
      },
      {
        name: "Azure Storage migration",
        description: "Moving data to and from Azure Storage.",
        status: "in-development",
      },
      { name: "Amazon S3 migration", description: "Moving objects to and from Amazon S3.", status: "in-development" },
      { name: "MinIO migration", description: "Moving objects to and from MinIO.", status: "in-development" },
    ],
    screenshots: [],
    demoUrl: "",
    repoUrl: "",
    diagramId: "dbshift",
  },
  {
    slug: "kubesave",
    name: "KubeSave",
    category: "Kubernetes Cost Optimization",
    positioning: "Helping engineering teams understand and optimize Kubernetes infrastructure costs.",
    icon: "gauge",
    stage: "in-development",
    overview: [
      "KubeSave is a Kubernetes cost optimization product I am developing independently. It is aimed at engineering teams that need to see what their clusters cost and where that cost comes from.",
      "It connects resource utilization with cost at the cluster and namespace level, and turns that into recommendations a team can act on.",
    ],
    problem: [
      "Kubernetes makes it easy to run workloads and hard to see what they cost. Infrastructure is billed per node, while teams think in namespaces and workloads.",
      "Without that link between utilization and cost, over-provisioned resources stay unnoticed and optimization becomes guesswork.",
    ],
    targets: {
      label: "What it analyzes",
      items: ["Kubernetes clusters", "Namespaces", "Resource utilization", "Infrastructure cost"],
    },
    stack: [],
    features: [
      {
        name: "Kubernetes cost visibility",
        description: "A clear view of what Kubernetes infrastructure costs.",
        status: "in-development",
      },
      {
        name: "Resource utilization",
        description: "How much of the provisioned resources workloads actually use.",
        status: "in-development",
      },
      {
        name: "Cluster and namespace cost analysis",
        description: "Cost broken down by cluster and by namespace.",
        status: "in-development",
      },
      {
        name: "Optimization recommendations",
        description: "Suggestions for reducing cost based on utilization.",
        status: "in-development",
      },
      {
        name: "Infrastructure cost insights",
        description: "Insight into the infrastructure cost behind the clusters.",
        status: "in-development",
      },
    ],
    screenshots: [],
    demoUrl: "",
    repoUrl: "",
    diagramId: "kubesave",
  },
  {
    slug: "multicloud-finops",
    name: "Multi-Cloud Cost Optimization",
    category: "Cloud FinOps",
    positioning: "Consolidated cost visibility and optimization insights across Azure, AWS, and Google Cloud Platform.",
    icon: "chartPie",
    stage: "in-development",
    overview: [
      "Multi-Cloud Cost Optimization is a Cloud FinOps product I am developing independently. It brings cost data from Azure, AWS, and Google Cloud Platform into one consolidated view.",
      "The scope covers reporting by account and subscription, cost analysis down to individual resources, and insights that point to where spend can be reduced.",
    ],
    problem: [
      "Each cloud provider reports cost in its own console, with its own structure and terminology. Organizations that use more than one provider have no single place to see total spend.",
      "Comparing accounts and subscriptions, or finding the resources that drive cost, means stitching exports together by hand.",
    ],
    targets: {
      label: "Cloud platforms",
      items: ["Microsoft Azure", "AWS", "Google Cloud Platform"],
    },
    stack: [],
    features: [
      {
        name: "Consolidated cloud cost visibility",
        description: "One view of spend across Azure, AWS, and Google Cloud Platform.",
        status: "in-development",
      },
      {
        name: "Account and subscription reporting",
        description: "Cost reported per cloud account and subscription.",
        status: "in-development",
      },
      {
        name: "Resource cost analysis",
        description: "Cost analyzed down to individual resources.",
        status: "in-development",
      },
      {
        name: "Optimization insights",
        description: "Pointers to where cloud spend can be reduced.",
        status: "in-development",
      },
    ],
    screenshots: [],
    demoUrl: "",
    repoUrl: "",
    diagramId: "multicloud-finops",
  },
  {
    slug: "uptime-monitoring",
    name: "Uptime Monitoring",
    category: "Infrastructure Availability Monitoring",
    positioning: "Availability checks, service health, and incident notifications for the endpoints that matter.",
    icon: "heartPulse",
    stage: "in-development",
    overview: [
      "Uptime Monitoring is an infrastructure availability monitoring product I am developing independently. It checks endpoints and services, tracks their health, and notifies the team when something goes down.",
      "The scope is deliberately focused: endpoint monitoring, availability checks, service health, incident notifications, and dashboards.",
    ],
    problem: [
      "Teams often learn that an endpoint is down from the people using it. Availability needs to be checked from the outside, continuously, and independently of the system being monitored.",
      "When a check fails, the right people need to know quickly, and everyone needs one place to see current service health.",
    ],
    targets: {
      label: "What it monitors",
      items: ["Endpoints", "Services"],
    },
    stack: [],
    features: [
      {
        name: "Endpoint monitoring",
        description: "Monitoring of configured endpoints.",
        status: "in-development",
      },
      {
        name: "Availability checks",
        description: "Recurring checks that record whether a target is available.",
        status: "in-development",
      },
      {
        name: "Service health",
        description: "A health state for each monitored service.",
        status: "in-development",
      },
      {
        name: "Incident notifications",
        description: "Notifications when a monitored target becomes unavailable.",
        status: "in-development",
      },
      {
        name: "Monitoring dashboards",
        description: "Dashboards showing availability and service health.",
        status: "in-development",
      },
    ],
    screenshots: [],
    demoUrl: "",
    repoUrl: "",
    diagramId: "uptime-monitoring",
  },
];

export const stageLabels: Record<ProductStage, string> = {
  "in-development": "In development",
  preview: "Preview",
  released: "Released",
};

export const featureStatusLabels: Record<FeatureStatus, string> = {
  implemented: "Implemented",
  "in-development": "In development",
  planned: "Planned",
};

export const featureStatusDescriptions: Record<FeatureStatus, string> = {
  implemented: "Built and working today.",
  "in-development": "Being built; not yet released.",
  planned: "On the roadmap; work has not started.",
};

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
