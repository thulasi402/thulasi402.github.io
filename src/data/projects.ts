import type { IconName } from "@/components/ui/Icon";

export interface StackItem {
  name: string;
  role: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  icon: IconName;
  summary: string;
  stack: StackItem[];
  covers: string[];
  problem: string[];
  approach: string[];
  implementation: string[];
  challenges: string[];
  outcomes: string[];
  /** Id of the diagram in architecture.ts shown in the case study. */
  diagramId: string;
  /** Optional status note, e.g. for work that is planned rather than complete. */
  note?: string;
}

// Outcomes are qualitative on purpose. Add measured results only when you have real figures.
export const projects: Project[] = [
  {
    slug: "azure-aks-management",
    title: "Multi-Environment Azure and AKS Management",
    category: "Cloud Infrastructure & Kubernetes",
    icon: "boxes",
    summary:
      "Operating private AKS clusters across multiple Azure subscriptions and environments: upgrades, node pools, ingress, networking, storage, and workload availability.",
    stack: [
      { name: "Azure", role: "Subscriptions, networking, and platform services for each environment" },
      { name: "AKS", role: "Managed Kubernetes with private cluster configuration" },
      { name: "Kubernetes", role: "Workload orchestration, PodDisruptionBudgets, and scheduling" },
      { name: "Terraform", role: "Infrastructure provisioning as code" },
      { name: "Helm", role: "Packaging and releasing workloads" },
    ],
    covers: [
      "Private cluster architecture",
      "Multiple environment management",
      "Kubernetes version upgrades",
      "Node pool operations",
      "Ingress and networking",
      "Storage troubleshooting",
      "Workload availability",
      "PDB and scheduling considerations",
    ],
    problem: [
      "Several environments, spread across multiple Azure subscriptions, each run their own private AKS cluster. Every cluster has to stay current, reachable only through private networking, and available for the workloads running on it.",
      "Without a consistent operating model, Kubernetes upgrades, node pool changes, and troubleshooting across ingress, networking, and storage become slow, manual, and risky to repeat from one environment to the next.",
    ],
    approach: [
      "Treat every environment as an instance of one platform design: a private AKS cluster inside its own virtual network, provisioned with Terraform, with workloads released through Helm.",
      "Handle day-two operations as planned procedures rather than ad-hoc changes, and build workload availability into them with PodDisruptionBudgets and scheduling rules.",
    ],
    implementation: [
      "Private AKS clusters with the API server reachable only over private networking",
      "Environment management across multiple Azure subscriptions",
      "Kubernetes version upgrades for the control plane and node pools across environments",
      "Node pool operations: adding, scaling, upgrading, and retiring pools",
      "Ingress and networking configuration and troubleshooting for application traffic",
      "Storage troubleshooting for persistent volumes and claims",
      "Workload availability during maintenance using PodDisruptionBudgets and scheduling considerations",
    ],
    challenges: [
      "Private clusters restrict how engineers and pipelines reach the API server, so access paths have to be designed up front.",
      "Upgrades and node pool changes drain nodes; without PodDisruptionBudgets and sensible scheduling, routine maintenance interrupts workloads.",
      "Ingress, networking, and storage faults often surface with similar symptoms and need systematic isolation.",
      "Keeping several environments aligned while each one changes at its own pace.",
    ],
    outcomes: [
      "A consistent approach to operating private AKS clusters across environments and subscriptions",
      "Kubernetes upgrades and node pool changes carried out as planned, repeatable operations",
      "Workload availability safeguards (PDBs and scheduling) built into maintenance activities",
      "Hands-on depth in troubleshooting ingress, networking, and storage on AKS",
    ],
    diagramId: "azure-private-aks",
  },
  {
    slug: "centralized-logging",
    title: "Centralized Logging and Observability",
    category: "Observability",
    icon: "scrollText",
    summary:
      "A self-hosted Elastic stack on Kubernetes, run with the ECK operator and Filebeat, and operated as a platform service: health, index management, storage, and recovery planning.",
    stack: [
      { name: "ELK Stack", role: "Self-hosted centralized logging platform" },
      { name: "Elasticsearch", role: "Log storage, indexing, and search" },
      { name: "Kibana", role: "Search, exploration, and dashboards" },
      { name: "ECK", role: "Operator that deploys and manages the Elastic stack on Kubernetes" },
      { name: "Filebeat", role: "Collects and ships container logs" },
      { name: "Kubernetes", role: "Runs the stack and the workloads being logged" },
    ],
    covers: [
      "Self-hosted ELK deployments",
      "Elasticsearch health monitoring",
      "Index management",
      "Storage and disk watermark issues",
      "Cluster troubleshooting",
      "Backup and recovery planning",
    ],
    problem: [
      "Logs from workloads spread across Kubernetes need to be searchable in one place, otherwise troubleshooting means going from pod to pod.",
      "Running Elasticsearch yourself adds its own operational load: cluster health, index growth, disk watermarks, and a plan for recovering the data.",
    ],
    approach: [
      "Self-host the Elastic stack on Kubernetes using the ECK operator and ship container logs with Filebeat.",
      "Operate Elasticsearch as a stateful platform service: watch cluster health, manage indices deliberately, stay ahead of disk watermarks, and plan for backup and recovery.",
    ],
    implementation: [
      "Self-hosted Elasticsearch and Kibana deployed on Kubernetes with the ECK operator",
      "Filebeat collecting container logs and shipping them to Elasticsearch",
      "Elasticsearch health monitoring covering cluster status and shard allocation",
      "Index management to keep index growth and retention under control",
      "Diagnosis and resolution of storage pressure and disk watermark conditions",
      "Cluster troubleshooting for degraded cluster states",
      "Backup and recovery planning for Elasticsearch data",
    ],
    challenges: [
      "Disk watermarks: once nodes cross the thresholds, Elasticsearch stops allocating shards and can block writes, so storage has to be watched ahead of time.",
      "Index growth is continuous; without retention decisions, storage eventually fills.",
      "Stateful workloads on Kubernetes tie cluster health to persistent volumes and node operations.",
      "Planning backup and recovery for a system that is ingesting continuously.",
    ],
    outcomes: [
      "Centralized, searchable logs for Kubernetes workloads through Kibana",
      "A self-hosted Elastic stack operated on Kubernetes with ECK",
      "Working practices for Elasticsearch health monitoring, index management, and disk watermark handling",
      "A backup and recovery plan for the logging platform",
    ],
    diagramId: "elk-observability",
  },
  {
    slug: "rabbitmq-monitoring",
    title: "RabbitMQ Monitoring Automation",
    category: "Monitoring & Automation",
    icon: "bellRing",
    summary:
      "A Python monitor that polls the RabbitMQ HTTP API for queue depth, message backlog, and node disk, and sends threshold-based notifications. Containerized and deployed on Kubernetes.",
    stack: [
      { name: "Python", role: "Monitoring service and threshold logic" },
      { name: "RabbitMQ HTTP API", role: "Source of queue and node metrics" },
      { name: "Docker", role: "Container image for the monitor" },
      { name: "Kubernetes", role: "Runs the monitor alongside existing workloads" },
    ],
    covers: [
      "Queue depth monitoring",
      "Message backlog alerts",
      "Node disk monitoring",
      "Threshold-based notifications",
      "Automated monitoring deployment",
    ],
    problem: [
      "Queue backlogs and disk pressure on RabbitMQ nodes are easy to miss until they affect message flow.",
      "Checking queues and nodes by hand does not scale and depends on someone remembering to look.",
    ],
    approach: [
      "Build a small Python service that polls the RabbitMQ HTTP API for queue and node metrics and compares them with configurable thresholds.",
      "Send a notification when a threshold is crossed, package the service as a container, and run it on Kubernetes so it is deployed like any other workload.",
    ],
    implementation: [
      "Python monitor built on the RabbitMQ HTTP API",
      "Queue depth monitoring per queue",
      "Message backlog alerts when a queue grows past its threshold",
      "Node disk monitoring",
      "Threshold-based notifications",
      "Container image built with Docker and deployed on Kubernetes for automated monitoring",
    ],
    challenges: [
      "Choosing thresholds that catch real backlogs without creating alert noise.",
      "Polling the management API at an interval that is timely without adding load to the broker.",
      "Covering many queues and nodes from one configuration.",
      "Keeping the monitor simple enough to deploy and run with the existing workloads.",
    ],
    outcomes: [
      "Automated visibility into queue depth and message backlogs",
      "Node disk monitoring with threshold-based notifications",
      "A containerized monitor running on Kubernetes in place of manual checks",
    ],
    diagramId: "rabbitmq-monitoring",
  },
  {
    slug: "azure-automation",
    title: "Azure Infrastructure Automation",
    category: "Infrastructure Automation",
    icon: "terminal",
    summary:
      "Automation for recurring Azure operations: VM start and stop schedules, storage container reporting, ACR tag cleanup, resource inventory, policy enforcement, and notifications.",
    stack: [
      { name: "Python", role: "Automation and reporting scripts" },
      { name: "PowerShell", role: "Azure operations scripting" },
      { name: "Azure CLI", role: "Scripted access to Azure resources" },
      { name: "Terraform", role: "Infrastructure managed as code" },
    ],
    covers: [
      "Automated VM start and stop schedules",
      "Storage container reporting",
      "ACR tag cleanup",
      "Resource inventory",
      "Azure policy enforcement",
      "Automated notifications",
    ],
    problem: [
      "Routine Azure operations, such as starting and stopping VMs, reporting on storage, cleaning up registry tags, and keeping an inventory, take time and drift when they are done by hand.",
      "Across several subscriptions the same manual tasks multiply, and governance depends on people remembering the rules.",
    ],
    approach: [
      "Automate recurring maintenance and reporting with Python, PowerShell, and Azure CLI, and keep infrastructure itself in Terraform.",
      "Use Azure Policy to enforce governance rules, and send notifications so the results of each job reach the team.",
    ],
    implementation: [
      "Automated VM start and stop schedules",
      "Storage container reporting",
      "Azure Container Registry tag cleanup",
      "Resource inventory across subscriptions",
      "Azure policy enforcement",
      "Automated notifications for maintenance and reporting jobs",
    ],
    challenges: [
      "Running automation safely across multiple subscriptions and environments.",
      "Cleanup jobs, such as ACR tag cleanup, must be precise about what they remove.",
      "Schedules have to follow how each environment is actually used.",
      "Reports and notifications need to stay useful rather than noisy.",
    ],
    outcomes: [
      "Scheduled VM start and stop instead of manual operation",
      "Regular storage container and resource inventory reporting",
      "Automated ACR tag cleanup",
      "Azure policies enforced as part of governance",
      "Automated notifications for maintenance and reporting jobs",
    ],
    diagramId: "azure-automation",
  },
  {
    slug: "cicd-modernization",
    title: "CI/CD and GitOps Modernization",
    category: "CI/CD & GitOps",
    icon: "gitBranch",
    summary:
      "Modernizing delivery: repository migration, CI on GitHub Actions, Kubernetes deployments through Devtron, and a GitOps architecture designed around ArgoCD.",
    stack: [
      { name: "Bitbucket", role: "Source repositories and existing pipelines" },
      { name: "GitHub Actions", role: "CI workflows for build and test" },
      { name: "Devtron", role: "Kubernetes application deployments" },
      { name: "ArgoCD", role: "GitOps delivery (adoption planned)" },
      { name: "Docker", role: "Container image builds" },
      { name: "Kubernetes", role: "Deployment target for each environment" },
    ],
    covers: [
      "Repository migration",
      "CI/CD modernization",
      "GitOps architecture",
      "Automated deployments",
      "Environment-based deployment workflows",
    ],
    problem: [
      "Build and deployment pipelines had grown across several tools, which makes delivery harder to reason about, maintain, and audit.",
      "Modernizing means consolidating how code is built and deployed, and moving toward Git as the single source of truth for what runs in each environment.",
    ],
    approach: [
      "Migrate repositories, rebuild CI on GitHub Actions, and standardize container builds with Docker.",
      "Design a GitOps model around ArgoCD in which environment state lives in Git and deployments follow environment-based workflows.",
    ],
    implementation: [
      "Repository migration as part of CI/CD modernization",
      "GitHub Actions workflows for build and test",
      "Container image builds with Docker",
      "Kubernetes application deployments through Devtron",
      "GitOps architecture designed around ArgoCD",
      "Automated deployments with environment-based workflows",
    ],
    challenges: [
      "Migrating repositories and pipelines without interrupting the teams shipping from them.",
      "Running old and new pipelines side by side during the transition.",
      "Designing environment promotion so each environment has a clear, auditable path.",
      "Introducing GitOps concepts incrementally rather than all at once.",
    ],
    outcomes: [
      "Repositories and pipelines moved onto a modern CI/CD foundation",
      "Automated, environment-based deployment workflows",
      "A defined GitOps architecture with ArgoCD as the basis for adoption",
    ],
    diagramId: "gitops-pipeline",
    note: "GitOps with ArgoCD is in the planning stage; the architecture shown is the target design.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
