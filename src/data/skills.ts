export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Cloud Platforms",
    icon: "cloud",
    skills: [
      "Microsoft Azure",
      "Amazon Web Services (AWS)",
      "Google Cloud Platform (GCP)",
      "Azure Storage",
      "Azure Key Vault",
      "Azure Container Registry",
      "Azure Networking",
      "Azure Policy & Governance"
    ]
  },
  {
    name: "Container Orchestration",
    icon: "box",
    skills: [
      "Kubernetes",
      "Azure Kubernetes Service (AKS)",
      "Docker",
      "Helm",
      "Ingress Controllers",
      "Container Registry Management",
      "Pod Disruption Budgets",
      "Kubernetes Networking"
    ]
  },
  {
    name: "Infrastructure as Code",
    icon: "file-code",
    skills: [
      "Terraform",
      "Azure CLI",
      "PowerShell",
      "Python Automation",
      "Infrastructure Automation",
      "Configuration Management",
      "Azure Resource Manager (ARM)"
    ]
  },
  {
    name: "CI/CD & GitOps",
    icon: "git-branch",
    skills: [
      "GitHub Actions",
      "Bitbucket Pipelines",
      "Jenkins",
      "Devtron",
      "ArgoCD",
      "GitOps Workflows",
      "Pipeline Automation",
      "Deployment Strategies"
    ]
  },
  {
    name: "Observability & Monitoring",
    icon: "activity",
    skills: [
      "Elasticsearch",
      "Kibana",
      "ELK Stack",
      "ECK Operator",
      "Filebeat",
      "Prometheus",
      "Grafana",
      "Log Aggregation",
      "Metrics & Alerting"
    ]
  },
  {
    name: "Messaging & Queuing",
    icon: "message-square",
    skills: [
      "RabbitMQ",
      "Queue Monitoring",
      "Message Broker Management"
    ]
  },
  {
    name: "Cloud FinOps",
    icon: "dollar-sign",
    skills: [
      "Azure Cost Management",
      "Kubecost",
      "Cloud Cost Optimization",
      "Multi-cloud Cost Analysis",
      "Resource Utilization Analysis",
      "FinOps Best Practices"
    ]
  },
  {
    name: "Programming & Scripting",
    icon: "code-2",
    skills: [
      "Python",
      "PowerShell",
      "Bash",
      "YAML",
      "JSON",
      "REST APIs"
    ]
  }
];

export const certifications = [
  {
    name: "Microsoft Azure Administrator Associate",
    code: "AZ-104",
    issuer: "Microsoft",
    status: "completed",
    year: "2026", // Completion year to be provided
    credentialUrl: "" // Optional credential URL
  },
  {
    name: "Microsoft DevOps Engineer Expert",
    code: "AZ-400",
    issuer: "Microsoft",
    status: "planned", // Only shown if confirmed
    year: null,
    credentialUrl: ""
  }
];
