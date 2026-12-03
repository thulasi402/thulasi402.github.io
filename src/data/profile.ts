import type { IconName } from "@/components/ui/Icon";

// The only place the experience figures are defined; every page reads them from here.
const experienceYears = { it: "10+", devops: "7+" };

export interface Highlight {
  icon: IconName;
  label: string;
  value?: string;
}

export interface FocusArea {
  icon: IconName;
  title: string;
  description: string;
  tools: string[];
}

export interface AboutTopic {
  icon: IconName;
  title: string;
  body: string;
}

export const profile = {
  name: "Thulasi Reddy",
  role: "DevOps Lead",
  titles: ["DevOps Lead", "Senior DevOps Engineer", "Cloud Infrastructure Architect"],
  contactTitles: ["DevOps Lead", "Cloud Infrastructure", "Platform Engineering"],
  location: "Hyderabad, India",
  headline: { lead: "Engineering", accent: "Reliable Cloud Platforms." },
  subheadline: "Automating Infrastructure. Building Products. Leading Engineering.",
  introduction: [
    `I am a DevOps and Cloud Infrastructure professional with ${experienceYears.it} years of overall IT experience, including ${experienceYears.devops} years specializing in DevOps engineering. My work focuses on cloud infrastructure, Kubernetes platforms, infrastructure automation, observability, CI/CD modernization, and cloud cost optimization.`,
    "Beyond enterprise engineering, I independently build products that solve practical infrastructure and platform engineering challenges.",
  ],
  experienceYears,

  // Contact details. An empty value shows a placeholder instead of a link.
  email: "",
  linkedIn: "",
  github: "https://github.com/thulasi402",
  githubHandle: "thulasi402",

  // Put the PDF at public/resume.pdf; the download buttons enable themselves once the file exists.
  resumeFile: "resume.pdf",
  resumeDownloadName: "Thulasi-Reddy-Resume.pdf",

  highlights: [
    { icon: "calendar", value: experienceYears.it, label: "Years in IT" },
    { icon: "infinity", value: experienceYears.devops, label: "Years in DevOps" },
    { icon: "cloud", label: "Azure Cloud Engineering" },
    { icon: "boxes", label: "Kubernetes & Platform Engineering" },
    { icon: "terminal", label: "Infrastructure Automation" },
    { icon: "rocket", label: "Independent Product Development" },
  ] satisfies Highlight[],
};

export const focusAreas: FocusArea[] = [
  {
    icon: "cloud",
    title: "Cloud Infrastructure",
    description:
      "Multiple Azure subscriptions and environments: networking, storage, Key Vault, container registries, and governance policies.",
    tools: ["Microsoft Azure", "Azure Networking", "Key Vault", "AWS", "GCP"],
  },
  {
    icon: "boxes",
    title: "Kubernetes Platforms",
    description:
      "Operating AKS clusters, including private clusters: version upgrades, node pools, ingress, storage, and workload availability.",
    tools: ["Kubernetes", "AKS", "Helm", "Docker"],
  },
  {
    icon: "terminal",
    title: "Infrastructure Automation",
    description:
      "Terraform for provisioning, with Python, PowerShell, and Azure CLI tooling for recurring maintenance and reporting.",
    tools: ["Terraform", "Python", "PowerShell", "Azure CLI"],
  },
  {
    icon: "gitBranch",
    title: "CI/CD Modernization",
    description:
      "Maintaining and modernizing pipelines across Jenkins, Bitbucket, Devtron, and GitHub Actions, with GitOps adoption planned on ArgoCD.",
    tools: ["GitHub Actions", "Jenkins", "Devtron", "ArgoCD"],
  },
  {
    icon: "activity",
    title: "Observability",
    description:
      "Self-hosted Elasticsearch and Kibana on Kubernetes with ECK and Filebeat, plus monitoring automation for RabbitMQ.",
    tools: ["Elasticsearch", "Kibana", "ECK", "Filebeat", "RabbitMQ"],
  },
  {
    icon: "wallet",
    title: "Cloud Cost Optimization",
    description:
      "Azure governance and resource policies, scheduled start and stop, cleanup automation, and visibility into where spend goes.",
    tools: ["Azure Cost Management", "Kubecost", "Azure Policy"],
  },
];

export const about = {
  journey: [
    `I have spent ${experienceYears.it} years in IT, including ${experienceYears.devops} years dedicated to DevOps engineering. Today I work as a DevOps Lead, responsible for the cloud infrastructure and Kubernetes platforms that engineering teams build and ship on.`,
    "Most of that work is enterprise infrastructure on Microsoft Azure: multiple subscriptions and environments, private AKS clusters, networking, storage, and the delivery pipelines around them. I care about infrastructure that is defined in code, observable by default, and economical to run.",
    "Outside of that role, I design and build my own products for problems I know first-hand as a platform engineer: database and storage migration, Kubernetes and multi-cloud cost visibility, and uptime monitoring.",
  ],
  topics: [
    {
      icon: "cloud",
      title: "Cloud infrastructure",
      body: "Azure is my primary platform: subscriptions, networking, storage, Key Vault, and container registries across multiple environments, with working knowledge of AWS and Google Cloud.",
    },
    {
      icon: "server",
      title: "Enterprise infrastructure operations",
      body: "Running production means upgrades, capacity, access, and troubleshooting across networking, ingress, storage, and workloads. I focus on making that operational work planned and repeatable.",
    },
    {
      icon: "boxes",
      title: "Kubernetes and platform engineering",
      body: "I operate Azure Kubernetes Service clusters, including private clusters: version upgrades, node pool management, ingress, storage, and workload availability.",
    },
    {
      icon: "fileCode",
      title: "Infrastructure as Code",
      body: "Infrastructure is provisioned and changed through Terraform and scripted tooling rather than manual steps, so environments stay consistent and changes stay reviewable.",
    },
    {
      icon: "workflow",
      title: "Automation and reliability",
      body: "Recurring operational tasks such as VM schedules, registry cleanup, inventory, and reporting are automated with Python, PowerShell, and Azure CLI, so routine work does not depend on manual effort.",
    },
    {
      icon: "activity",
      title: "Monitoring and observability",
      body: "I run self-hosted Elasticsearch and Kibana on Kubernetes with ECK and Filebeat for centralized logging, and build monitoring automation such as RabbitMQ queue-depth and disk alerts.",
    },
    {
      icon: "wallet",
      title: "Cloud cost optimization",
      body: "I treat cost as an engineering concern: Azure governance and resource policies, scheduled shutdowns, cleanup automation, and clear visibility into spend.",
    },
    {
      icon: "rocket",
      title: "Independent product development",
      body: "Alongside my role, I am independently developing four products: DBShift, KubeSave, a multi-cloud cost optimization platform, and an uptime monitoring tool. All four are in development.",
    },
    {
      icon: "users",
      title: "Engineering leadership",
      body: "As a DevOps Lead, I lead DevOps and cloud infrastructure engineering activities: setting technical direction, planning initiatives such as GitOps adoption, and driving automation and cost discipline across environments.",
    },
  ] satisfies AboutTopic[],
};
