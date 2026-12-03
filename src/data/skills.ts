import type { IconName } from "@/components/ui/Icon";

export interface SkillCategory {
  id: string;
  name: string;
  icon: IconName;
  summary: string;
  skills: string[];
  /** Slugs from projects.ts where this category is applied. */
  appliedIn: string[];
  /** Slugs from products.ts that build on this category. */
  relatedProducts?: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "cloud",
    name: "Cloud",
    icon: "cloud",
    summary: "Azure-first infrastructure across subscriptions and environments, with multi-cloud breadth.",
    skills: [
      "Microsoft Azure",
      "AWS",
      "Google Cloud Platform",
      "Azure Storage",
      "Azure Key Vault",
      "Azure Container Registry",
      "Azure Networking",
    ],
    appliedIn: ["azure-aks-management", "azure-automation"],
  },
  {
    id: "containers",
    name: "Containers",
    icon: "boxes",
    summary: "Running and upgrading Kubernetes platforms and the workloads deployed on them.",
    skills: ["Kubernetes", "AKS", "Docker", "Helm", "Ingress", "Container Registry"],
    appliedIn: ["azure-aks-management", "rabbitmq-monitoring"],
  },
  {
    id: "iac",
    name: "Infrastructure as Code",
    icon: "fileCode",
    summary: "Provisioning and operating infrastructure through code and scripts instead of manual steps.",
    skills: ["Terraform", "Infrastructure Automation", "Azure CLI", "PowerShell", "Python"],
    appliedIn: ["azure-automation", "azure-aks-management"],
  },
  {
    id: "cicd",
    name: "CI/CD and GitOps",
    icon: "gitBranch",
    summary: "Build and deployment pipelines, moving toward Git as the source of truth for environments.",
    skills: ["GitHub Actions", "Bitbucket Pipelines", "Jenkins", "Devtron", "ArgoCD", "GitOps"],
    appliedIn: ["cicd-modernization"],
  },
  {
    id: "observability",
    name: "Observability",
    icon: "activity",
    summary: "Centralized logging, metrics, and dashboards for the platform and its workloads.",
    skills: ["Elasticsearch", "Kibana", "ELK Stack", "ECK Operator", "Filebeat", "Prometheus", "Grafana"],
    appliedIn: ["centralized-logging"],
  },
  {
    id: "messaging",
    name: "Messaging",
    icon: "messages",
    summary: "Operating message brokers and monitoring queue depth, backlog, and node health.",
    skills: ["RabbitMQ"],
    appliedIn: ["rabbitmq-monitoring"],
  },
  {
    id: "finops",
    name: "FinOps",
    icon: "wallet",
    summary: "Making cloud and Kubernetes spend visible, attributable, and actionable.",
    skills: ["Azure Cost Management", "Kubecost", "Cloud Cost Optimization", "Multi-cloud Cost Management"],
    appliedIn: ["azure-automation"],
    relatedProducts: ["kubesave", "multicloud-finops"],
  },
];
