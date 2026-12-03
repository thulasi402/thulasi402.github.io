import type { IconName } from "@/components/ui/Icon";

export interface ResponsibilityGroup {
  icon: IconName;
  category: string;
  items: string[];
}

export interface Role {
  title: string;
  company: string;
  period: string;
  location: string;
  type: string;
  responsibilities: ResponsibilityGroup[];
}

const current: Role = {
  title: "DevOps Lead",
  company: "73Strings",
  period: "Mar-2021 to present",
  location: "Bangalore, India",
  type: "Full-time",
  responsibilities: [
    {
      icon: "boxes",
      category: "Cloud Infrastructure & Kubernetes",
      items: [
        "Lead DevOps and cloud infrastructure engineering activities across multiple Azure subscriptions",
        "Manage and operate Azure Kubernetes Service (AKS) clusters, including private cluster configurations",
        "Perform Kubernetes version upgrades and node pool management operations",
        "Troubleshoot ingress controllers, networking, persistent storage, and workload availability",
        "Implement Pod Disruption Budgets (PDB) and scheduling optimizations",
      ],
    },
    {
      icon: "terminal",
      category: "Infrastructure as Code & Automation",
      items: [
        "Implement infrastructure automation using Terraform for Azure resources",
        "Develop automation scripts using Python, PowerShell, and Azure CLI",
        "Automate VM lifecycle management, storage reporting, and resource inventory",
        "Build tools for Azure Container Registry cleanup and policy enforcement",
      ],
    },
    {
      icon: "gitBranch",
      category: "CI/CD & GitOps",
      items: [
        "Maintain and enhance CI/CD pipelines using Jenkins, Bitbucket Pipelines, and GitHub Actions",
        "Implement deployment workflows with Devtron for Kubernetes applications",
        "Plan GitOps adoption with ArgoCD",
        "Modernize CI/CD practices and repository migration initiatives",
      ],
    },
    {
      icon: "activity",
      category: "Observability & Monitoring",
      items: [
        "Deploy and manage self-hosted Elasticsearch clusters using ECK Operator",
        "Configure Kibana dashboards and log aggregation with Filebeat",
        "Monitor Elasticsearch cluster health, index management, and storage issues",
        "Develop automated monitoring for RabbitMQ queue depths and node health",
        "Implement custom alerting and notification systems",
      ],
    },
    {
      icon: "shieldCheck",
      category: "Cloud Governance & FinOps",
      items: [
        "Implement Azure governance policies and resource management standards",
        "Drive cloud cost optimization initiatives across Azure subscriptions",
        "Analyze resource utilization and identify cost-saving opportunities",
        "Establish FinOps practices for cloud financial management",
      ],
    },
  ],
};

export const experience = {
  current,

  // Earlier roles are summarized on the page. Add entries here (same shape as `current`) to list them on the timeline.
  previousRoles: [] as Role[],

  keyAreas: [
    "Cloud Infrastructure Architecture",
    "Kubernetes Platform Engineering",
    "Infrastructure Automation",
    "CI/CD & GitOps",
    "Observability & Monitoring",
    "Cloud Cost Optimization",
  ],
};
