import type { IconName } from "@/components/ui/Icon";

export type RepositoryCategory =
  | "Engineering tools"
  | "Automation scripts"
  | "Infrastructure code"
  | "Technical documentation";

export interface Repository {
  name: string;
  description: string;
  url: string;
  category: RepositoryCategory;
  language?: string;
  topics?: string[];
}

/**
 * Featured repositories shown on the GitHub & Open Source page.
 * Add real, public repositories only. Example:
 *
 * {
 *   name: "repository-name",
 *   description: "One sentence on what it does.",
 *   url: "https://github.com/thulasi402/repository-name",
 *   category: "Automation scripts",
 *   language: "Python",
 *   topics: ["azure", "automation"],
 * }
 */
export const repositories: Repository[] = [];

export interface RepositoryCategoryInfo {
  name: RepositoryCategory;
  icon: IconName;
  description: string;
  related?: { label: string; href: string };
}

export const repositoryCategories: RepositoryCategoryInfo[] = [
  {
    name: "Engineering tools",
    icon: "wrench",
    description: "Utilities built to solve specific operational problems, such as monitoring queues and node health.",
    related: { label: "RabbitMQ monitoring automation", href: "/projects/rabbitmq-monitoring/" },
  },
  {
    name: "Automation scripts",
    icon: "terminal",
    description: "Python, PowerShell, and Azure CLI scripts for recurring maintenance, cleanup, and reporting.",
    related: { label: "Azure infrastructure automation", href: "/projects/azure-automation/" },
  },
  {
    name: "Infrastructure code",
    icon: "fileCode",
    description: "Terraform and Helm definitions for provisioning cloud infrastructure and releasing workloads.",
    related: { label: "Azure and AKS management", href: "/projects/azure-aks-management/" },
  },
  {
    name: "Technical documentation",
    icon: "bookOpen",
    description: "Architecture notes, runbooks, and write-ups of the patterns behind the work on this site.",
    related: { label: "Architecture showcase", href: "/architecture/" },
  },
];
