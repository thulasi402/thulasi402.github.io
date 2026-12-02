export interface Project {
  id: string;
  title: string;
  category: string;
  technologies: string[];
  problem: string;
  approach: string;
  implementation: string[];
  challenges: string[];
  outcomes: string[];
  architecture?: string; // Mermaid diagram
}

export const projects: Project[] = [
  {
    id: "azure-aks-management",
    title: "Multi-Environment Azure and AKS Management",
    category: "Cloud Infrastructure & Kubernetes",
    technologies: ["Azure", "AKS", "Kubernetes", "Terraform", "Helm", "Azure Networking"],
    problem: "Managing multiple Azure subscriptions and environments with private AKS clusters, ensuring high availability, security, and operational excellence across diverse workloads.",
    approach: "Implemented comprehensive Azure infrastructure management with focus on private AKS clusters, automated operations, and robust networking architecture.",
    implementation: [
      "Architected and deployed private AKS clusters with secure networking configurations",
      "Managed multiple environments (dev, staging, production) across Azure subscriptions",
      "Performed regular Kubernetes version upgrades with zero-downtime strategies",
      "Implemented node pool operations including scaling, upgrades, and maintenance",
      "Configured and troubleshot ingress controllers for application routing",
      "Resolved persistent storage issues and optimized storage class configurations",
      "Implemented Pod Disruption Budgets (PDB) for workload availability",
      "Optimized pod scheduling and resource allocation across node pools"
    ],
    challenges: [
      "Managing private cluster access and connectivity requirements",
      "Coordinating Kubernetes upgrades across multiple environments",
      "Troubleshooting complex networking issues in private cluster scenarios",
      "Balancing workload availability with node maintenance operations"
    ],
    outcomes: [
      "Successfully managed enterprise-grade AKS infrastructure",
      "Maintained high availability across multiple environments",
      "Implemented secure private cluster architecture",
      "Established operational best practices for Kubernetes management"
    ]
  },
  {
    id: "centralized-logging",
    title: "Centralized Logging and Observability Platform",
    category: "Observability & Monitoring",
    technologies: ["Elasticsearch", "Kibana", "ELK Stack", "ECK Operator", "Filebeat", "Kubernetes"],
    problem: "Need for centralized log aggregation, analysis, and observability across distributed Kubernetes workloads and infrastructure components.",
    approach: "Deployed self-hosted ELK Stack using Elasticsearch Cloud on Kubernetes (ECK) Operator with comprehensive log collection and visualization capabilities.",
    implementation: [
      "Deployed Elasticsearch clusters using ECK Operator on Kubernetes",
      "Configured Kibana for log visualization and analysis dashboards",
      "Implemented Filebeat for log collection from multiple sources",
      "Set up index lifecycle management and retention policies",
      "Monitored Elasticsearch cluster health and performance metrics",
      "Resolved disk watermark issues and storage optimization",
      "Implemented backup and recovery strategies for Elasticsearch data",
      "Created custom Kibana dashboards for different teams and use cases"
    ],
    challenges: [
      "Managing Elasticsearch cluster stability and resource utilization",
      "Handling index storage growth and implementing retention policies",
      "Troubleshooting cluster health issues and shard allocation",
      "Optimizing query performance for large log volumes"
    ],
    outcomes: [
      "Established centralized observability platform for distributed systems",
      "Enabled efficient log analysis and troubleshooting capabilities",
      "Implemented scalable log aggregation architecture",
      "Reduced mean time to resolution (MTTR) through better visibility"
    ]
  },
  {
    id: "rabbitmq-monitoring",
    title: "RabbitMQ Monitoring Automation",
    category: "Monitoring & Automation",
    technologies: ["Python", "RabbitMQ HTTP API", "Docker", "Kubernetes", "Prometheus"],
    problem: "Need for automated monitoring of RabbitMQ queue depths, message backlogs, and node health with threshold-based alerting.",
    approach: "Developed Python-based monitoring solution leveraging RabbitMQ HTTP API for comprehensive queue and node monitoring with automated alerts.",
    implementation: [
      "Built Python application for RabbitMQ metrics collection via HTTP API",
      "Implemented queue depth monitoring with configurable thresholds",
      "Created message backlog alerting for critical queues",
      "Developed node disk space monitoring and alerts",
      "Containerized monitoring application with Docker",
      "Deployed monitoring solution on Kubernetes for high availability",
      "Integrated with notification systems for threshold breaches",
      "Created monitoring dashboards for queue health visibility"
    ],
    challenges: [
      "Handling multiple RabbitMQ clusters and environments",
      "Implementing efficient API polling without overloading RabbitMQ",
      "Managing alert fatigue with intelligent threshold configuration",
      "Ensuring monitoring solution reliability and availability"
    ],
    outcomes: [
      "Automated RabbitMQ infrastructure monitoring",
      "Proactive identification of queue backlog issues",
      "Reduced messaging system incidents through early detection",
      "Improved operational visibility into message broker health"
    ]
  },
  {
    id: "azure-automation",
    title: "Azure Infrastructure Automation",
    category: "Infrastructure Automation",
    technologies: ["Python", "PowerShell", "Azure CLI", "Terraform", "Azure Functions"],
    problem: "Manual infrastructure management tasks consuming significant operational time and introducing risk of human error.",
    approach: "Developed comprehensive automation suite for Azure resource management, lifecycle operations, and reporting.",
    implementation: [
      "Automated VM start/stop schedules for cost optimization",
      "Built storage container reporting and usage analysis tools",
      "Implemented Azure Container Registry (ACR) tag cleanup automation",
      "Created resource inventory and compliance reporting systems",
      "Automated Azure policy enforcement and remediation",
      "Developed automated notification systems for resource events",
      "Implemented infrastructure drift detection and reporting",
      "Built automated backup verification and reporting tools"
    ],
    challenges: [
      "Managing automation across multiple Azure subscriptions",
      "Ensuring safe execution of automated infrastructure operations",
      "Handling API rate limits and throttling scenarios",
      "Implementing proper error handling and rollback mechanisms"
    ],
    outcomes: [
      "Significantly reduced manual operational overhead",
      "Improved infrastructure consistency through automation",
      "Enhanced compliance and governance visibility",
      "Reduced cloud costs through automated resource management"
    ]
  },
  {
    id: "cicd-modernization",
    title: "CI/CD and GitOps Modernization",
    category: "CI/CD & GitOps",
    technologies: ["GitHub Actions", "Bitbucket", "Devtron", "ArgoCD", "Docker", "Kubernetes", "Helm"],
    problem: "Legacy CI/CD pipelines requiring modernization and transition to GitOps practices for improved deployment reliability and developer experience.",
    approach: "Executed comprehensive CI/CD modernization initiative including repository migration, pipeline automation, and GitOps implementation.",
    implementation: [
      "Migrated repositories from Bitbucket to GitHub with history preservation",
      "Modernized CI/CD pipelines using GitHub Actions",
      "Implemented Devtron for Kubernetes application deployments",
      "Planned and designed ArgoCD-based GitOps architecture",
      "Created environment-specific deployment workflows",
      "Implemented automated Docker image building and scanning",
      "Established Helm chart management and versioning practices",
      "Built deployment approval and promotion workflows"
    ],
    challenges: [
      "Migrating complex pipeline configurations to new platforms",
      "Ensuring zero disruption during CI/CD transition",
      "Training teams on GitOps practices and workflows",
      "Managing secrets and credentials across new systems"
    ],
    outcomes: [
      "Modernized CI/CD infrastructure with improved capabilities",
      "Established foundation for GitOps practices",
      "Improved deployment reliability and audit trail",
      "Enhanced developer experience with streamlined workflows"
    ]
  }
];
