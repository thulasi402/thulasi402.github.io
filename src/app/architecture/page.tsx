import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";

export const metadata = {
  title: "Architecture | Thulasi Reddy",
  description: "Infrastructure architecture diagrams and system design for cloud platforms and Kubernetes."
};

export default function ArchitecturePage() {
  const architectures = [
    {
      title: "Azure Private AKS Platform",
      description: "Multi-environment private AKS cluster architecture with secure networking, ingress, and storage configurations.",
      diagram: `graph TB
    subgraph Azure["Azure Cloud"]
        subgraph VNet["Virtual Network"]
            subgraph PrivateSubnet["Private Subnet"]
                AKS["Private AKS Cluster"]
                NodePool1["System Node Pool"]
                NodePool2["User Node Pool"]
            end
            subgraph IngressSubnet["Ingress Subnet"]
                Ingress["Ingress Controller"]
                AppGW["Application Gateway"]
            end
        end
        ACR["Azure Container Registry"]
        KV["Key Vault"]
        Storage["Azure Storage"]
    end

    subgraph External
        Users["Users"]
        DevOps["DevOps Team"]
    end

    Users --> AppGW
    AppGW --> Ingress
    Ingress --> AKS
    AKS --> NodePool1
    AKS --> NodePool2
    AKS --> ACR
    AKS --> KV
    AKS --> Storage
    DevOps -.Private Link.-> AKS`
    },
    {
      title: "GitHub Actions & ArgoCD GitOps Pipeline",
      description: "Modern CI/CD pipeline with GitHub Actions for build and ArgoCD for GitOps-based deployments.",
      diagram: `graph LR
    Dev["Developer"] --> Git["GitHub Repository"]
    Git --> GHA["GitHub Actions"]
    GHA --> Build["Build & Test"]
    Build --> Scan["Security Scan"]
    Scan --> Push["Push to ACR"]
    Push --> Update["Update Manifests"]
    Update --> GitOps["GitOps Repo"]

    ArgoCD["ArgoCD"] -.Watch.-> GitOps
    ArgoCD --> Deploy["Deploy to AKS"]
    Deploy --> Dev1["Dev Cluster"]
    Deploy --> Stage["Staging Cluster"]
    Deploy --> Prod["Production Cluster"]`
    },
    {
      title: "ELK Centralized Monitoring Platform",
      description: "Self-hosted Elasticsearch, Kibana, and Filebeat deployment for centralized log aggregation.",
      diagram: `graph TB
    subgraph Sources["Log Sources"]
        K8s["Kubernetes Pods"]
        Apps["Applications"]
        Infra["Infrastructure"]
    end

    subgraph ELK["ELK Stack on Kubernetes"]
        Filebeat["Filebeat DaemonSet"]
        Elasticsearch["Elasticsearch Cluster<br/>ECK Operator"]
        Kibana["Kibana"]
    end

    subgraph Storage
        PV["Persistent Volumes"]
    end

    K8s --> Filebeat
    Apps --> Filebeat
    Infra --> Filebeat
    Filebeat --> Elasticsearch
    Elasticsearch --> PV
    Elasticsearch --> Kibana
    Kibana --> Users["Users"]`
    },
    {
      title: "RabbitMQ Monitoring Automation",
      description: "Automated RabbitMQ monitoring system with queue depth tracking and alerting.",
      diagram: `graph TB
    RabbitMQ["RabbitMQ Cluster"] --> API["RabbitMQ HTTP API"]

    Monitor["Python Monitor<br/>Container"] --> API
    Monitor --> Collect["Collect Metrics"]
    Collect --> Check["Check Thresholds"]

    Check --> Alert1["Queue Depth Alert"]
    Check --> Alert2["Disk Space Alert"]
    Check --> Alert3["Message Rate Alert"]

    Alert1 --> Notify["Notification Service"]
    Alert2 --> Notify
    Alert3 --> Notify

    Monitor --> Dashboard["Monitoring Dashboard"]
    Notify --> Teams["Teams/Email/Slack"]`
    },
    {
      title: "Multi-Cloud Cost Optimization Platform",
      description: "Unified platform for aggregating and optimizing costs across Azure, AWS, and GCP.",
      diagram: `graph TB
    Azure["Azure<br/>Cost Management API"] --> Collector["Cost Data Collector"]
    AWS["AWS<br/>Cost Explorer API"] --> Collector
    GCP["GCP<br/>Billing API"] --> Collector

    Collector --> Process["Data Processing<br/>& Normalization"]
    Process --> DB["PostgreSQL<br/>Database"]

    DB --> Analytics["Analytics Engine"]
    Analytics --> Insights["Cost Insights"]
    Analytics --> Recommendations["Optimization<br/>Recommendations"]

    Insights --> Dashboard["Web Dashboard"]
    Recommendations --> Dashboard
    Dashboard --> Users["FinOps Team"]`
    },
    {
      title: "DBShift Migration Architecture",
      description: "Database and storage migration platform supporting multiple database engines and cloud storage.",
      diagram: `graph LR
    subgraph Source
        SrcDB["Source Database<br/>MySQL/PostgreSQL/MSSQL"]
        SrcStorage["Source Storage<br/>Azure/S3/MinIO"]
    end

    subgraph Migration["DBShift Platform"]
        Analyze["Schema Analysis"]
        Extract["Data Extraction"]
        Transform["Data Transformation"]
        Validate["Data Validation"]
    end

    subgraph Target
        TgtDB["Target Database<br/>MySQL/PostgreSQL/MSSQL"]
        TgtStorage["Target Storage<br/>Azure/S3/MinIO"]
    end

    SrcDB --> Analyze
    SrcStorage --> Extract
    Analyze --> Extract
    Extract --> Transform
    Transform --> Validate
    Validate --> TgtDB
    Validate --> TgtStorage`
    }
  ];

  return (
    <PageLayout>
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Infrastructure Architecture"
            title="System Design & Architecture Diagrams"
            description="Architecture patterns and system designs for cloud infrastructure, Kubernetes platforms, and automation solutions."
            centered
          />

          <div className="space-y-12">
            {architectures.map((arch, index) => (
              <div
                key={index}
                className="p-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl"
              >
                <h2 className="text-2xl font-bold text-slate-100 mb-2">{arch.title}</h2>
                <p className="text-slate-400 mb-6">{arch.description}</p>

                <div className="bg-white p-6 rounded-lg overflow-x-auto">
                  <pre className="mermaid text-sm">{arch.diagram}</pre>
                </div>

                <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <p className="text-slate-300 text-sm">
                    <strong className="text-blue-400">Note:</strong> Diagram requires Mermaid.js rendering.
                    For best viewing experience, this will be rendered client-side in the browser.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mermaid.js script */}
      <script
        type="module"
        dangerouslySetInnerHTML={{
          __html: `
            import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs';
            mermaid.initialize({
              startOnLoad: true,
              theme: 'dark',
              themeVariables: {
                primaryColor: '#3b82f6',
                primaryTextColor: '#e2e8f0',
                primaryBorderColor: '#1e40af',
                lineColor: '#60a5fa',
                secondaryColor: '#06b6d4',
                tertiaryColor: '#0ea5e9',
                background: '#1e293b',
                mainBkg: '#1e293b',
                secondBkg: '#334155',
                tertiaryBkg: '#475569'
              }
            });
          `
        }}
      />
    </PageLayout>
  );
}
