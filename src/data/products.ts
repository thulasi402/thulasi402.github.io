export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  scope: string[];
  technologies: string[];
  features: {
    implemented: string[];
    planned: string[];
  };
  status: "in-development" | "beta" | "production";
  architecture?: string; // Mermaid diagram
  demoUrl?: string;
  githubUrl?: string;
}

export const products: Product[] = [
  {
    id: "dbshift",
    name: "DBShift",
    tagline: "Simplifying Database and Storage Migration",
    category: "Database & Storage Migration Platform",
    description: "A comprehensive platform for migrating databases and storage across different systems, cloud providers, and environments.",
    problem: "Database and storage migrations are complex, time-consuming, and risky operations. Organizations struggle with data transfer between different database systems, cloud storage platforms, and need reliable migration tooling.",
    solution: "DBShift provides a unified platform for database and storage migrations with support for multiple database engines and storage systems, offering automated migration workflows, data validation, and minimal downtime strategies.",
    scope: [
      "MySQL migration",
      "PostgreSQL migration",
      "Microsoft SQL Server migration",
      "Elasticsearch data migration",
      "Azure Storage migration",
      "Amazon S3 migration",
      "MinIO object storage migration"
    ],
    technologies: ["Python", "Docker", "Kubernetes", "SQL", "NoSQL", "Object Storage APIs", "Data Streaming"],
    features: {
      implemented: [
        "Database connection validation",
        "Schema analysis and comparison",
        "Data extraction frameworks",
        "Storage migration foundation"
      ],
      planned: [
        "Automated schema migration",
        "Incremental data migration",
        "Data validation and verification",
        "Migration monitoring dashboard",
        "Rollback capabilities",
        "Multi-cloud storage migration",
        "Migration scheduling and orchestration"
      ]
    },
    status: "in-development",
    demoUrl: "", // To be provided when available
    githubUrl: "" // To be provided when available
  },
  {
    id: "kubesave",
    name: "KubeSave",
    tagline: "Kubernetes Cost Optimization Platform",
    category: "Kubernetes Cost Management",
    description: "A platform for understanding and optimizing Kubernetes infrastructure costs with detailed resource utilization analysis and optimization recommendations.",
    problem: "Organizations running Kubernetes struggle to understand their infrastructure costs at granular levels. Without proper visibility into resource utilization and cost allocation, teams cannot effectively optimize spending or make informed decisions about resource allocation.",
    solution: "KubeSave provides comprehensive cost visibility for Kubernetes clusters, analyzing resource utilization at cluster, namespace, and workload levels, and delivering actionable optimization recommendations.",
    scope: [
      "Kubernetes cost visibility",
      "Resource utilization analysis",
      "Cluster-level cost breakdown",
      "Namespace cost allocation",
      "Workload cost tracking",
      "Optimization recommendations",
      "Cost trending and forecasting"
    ],
    technologies: ["Python", "Kubernetes API", "Prometheus", "Docker", "PostgreSQL", "React", "Data Visualization"],
    features: {
      implemented: [
        "Kubernetes API integration",
        "Basic resource metrics collection",
        "Cost calculation framework",
        "Data storage architecture"
      ],
      planned: [
        "Real-time cost dashboard",
        "Namespace cost allocation",
        "Resource utilization analytics",
        "Right-sizing recommendations",
        "Idle resource detection",
        "Cost trending analysis",
        "Multi-cluster support",
        "Custom cost allocation rules",
        "Budget alerts and notifications"
      ]
    },
    status: "in-development",
    demoUrl: "",
    githubUrl: ""
  },
  {
    id: "multicloud-finops",
    name: "Multi-Cloud Cost Optimization",
    tagline: "Unified Cloud Financial Management",
    category: "Cloud FinOps Platform",
    description: "A centralized platform for managing and optimizing costs across Azure, AWS, and Google Cloud Platform with consolidated reporting and optimization insights.",
    problem: "Organizations using multiple cloud providers lack unified visibility into their total cloud spending. Managing costs across Azure, AWS, and GCP separately makes it difficult to understand overall cloud financial health, compare costs, and identify optimization opportunities across providers.",
    solution: "Multi-Cloud Cost Optimization provides a single pane of glass for cloud financial management, aggregating cost data from all major cloud providers and delivering actionable insights for cost optimization.",
    scope: [
      "Microsoft Azure cost management",
      "Amazon Web Services (AWS) cost management",
      "Google Cloud Platform (GCP) cost management",
      "Consolidated multi-cloud reporting",
      "Account and subscription cost breakdown",
      "Resource-level cost analysis",
      "Cross-cloud cost comparison",
      "Optimization recommendations"
    ],
    technologies: ["Python", "Azure Cost Management API", "AWS Cost Explorer API", "GCP Billing API", "PostgreSQL", "React", "Data Analytics"],
    features: {
      implemented: [
        "Azure cost data collection",
        "AWS cost API integration",
        "GCP billing integration",
        "Database schema design"
      ],
      planned: [
        "Unified cost dashboard",
        "Multi-cloud cost aggregation",
        "Account/subscription cost breakdown",
        "Service-level cost analysis",
        "Cost trending and forecasting",
        "Budget management and alerts",
        "Reserved instance recommendations",
        "Rightsizing recommendations",
        "Anomaly detection",
        "Custom cost allocation tags",
        "Executive reporting"
      ]
    },
    status: "in-development",
    demoUrl: "",
    githubUrl: ""
  },
  {
    id: "uptime-monitoring",
    name: "Uptime Monitoring",
    tagline: "Infrastructure Availability Monitoring",
    category: "Availability Monitoring Platform",
    description: "A monitoring platform for tracking endpoint availability, service health, and infrastructure uptime with incident notifications and status dashboards.",
    problem: "Organizations need reliable monitoring of their critical endpoints and services to ensure availability and quickly detect outages. Traditional monitoring solutions can be complex, expensive, or lack specific features needed for modern infrastructure.",
    solution: "Uptime Monitoring provides straightforward endpoint and service health monitoring with configurable checks, incident notifications, and visibility dashboards for infrastructure availability.",
    scope: [
      "HTTP/HTTPS endpoint monitoring",
      "Service health checks",
      "Availability tracking",
      "Response time monitoring",
      "Incident notifications",
      "Status dashboards",
      "Uptime SLA reporting"
    ],
    technologies: ["Python", "Docker", "PostgreSQL", "Redis", "React", "WebSockets", "SMTP/Webhook APIs"],
    features: {
      implemented: [
        "HTTP endpoint checking framework",
        "Basic availability tracking",
        "Data storage architecture",
        "Notification system foundation"
      ],
      planned: [
        "Configurable monitoring intervals",
        "Multi-protocol support (HTTP, TCP, ICMP)",
        "Response time tracking",
        "Status code monitoring",
        "SSL certificate expiration alerts",
        "Incident notification system",
        "Status page generation",
        "Uptime SLA calculations",
        "Historical availability reports",
        "Maintenance window scheduling",
        "Multi-region monitoring"
      ]
    },
    status: "in-development",
    demoUrl: "",
    githubUrl: ""
  }
];
