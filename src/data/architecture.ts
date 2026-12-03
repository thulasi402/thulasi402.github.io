export type DiagramKind = "pattern" | "target" | "concept";

export type DiagramGroup = "Platform engineering" | "Independent products";

export interface DiagramComponent {
  name: string;
  role: string;
}

export interface Diagram {
  id: string;
  title: string;
  kind: DiagramKind;
  group: DiagramGroup;
  summary: string;
  /** Flow direction on wide screens. Small screens always flow top to bottom. */
  direction: "LR" | "TB";
  /**
   * Mermaid flowchart body, without the `flowchart <direction>` header: the renderer adds
   * the header so the same definition can be laid out for wide and narrow screens.
   * Node classes available: accent, data, actor.
   */
  definition: string;
  /**
   * Extra Mermaid lines used only on narrow screens. Invisible links (`a ~~~ b`) stack nodes
   * that would otherwise sit side by side, so the diagram fits a phone without sideways scrolling.
   */
  narrow?: string;
  /**
   * Measured size of the rendered diagram in each layout, as [width, height] in pixels. The page
   * reserves this space before the diagram renders so nothing jumps while it loads. Optional:
   * a diagram without it still renders, and a stale value only causes a small shift.
   */
  size?: { wide: [number, number]; narrow: [number, number] };
  components: DiagramComponent[];
  dataFlow: string[];
  relationships: string[];
  related: { label: string; href: string };
}

export const diagramKinds: Record<DiagramKind, { label: string; description: string }> = {
  pattern: {
    label: "Reference pattern",
    description: "A simplified view of a pattern I work with. It is not a map of any specific environment.",
  },
  target: {
    label: "Target design",
    description: "A planned design. Adoption is in progress or still ahead.",
  },
  concept: {
    label: "Conceptual design",
    description: "The design of a product that is in development. Expect it to change.",
  },
};

export const diagramGroups: { name: DiagramGroup; description: string }[] = [
  {
    name: "Platform engineering",
    description: "Patterns behind the cloud infrastructure, delivery, and observability work in my case studies.",
  },
  {
    name: "Independent products",
    description: "Conceptual designs for the products I am developing independently.",
  },
];

export const diagrams: Diagram[] = [
  {
    id: "azure-private-aks",
    title: "Azure private AKS platform",
    kind: "pattern",
    group: "Platform engineering",
    summary:
      "A private AKS cluster inside a virtual network. The Kubernetes API server has no public endpoint, infrastructure is provisioned with Terraform, and workloads are released with Helm. The same design is repeated for each environment.",
    direction: "LR",
    definition: `
  eng(["Engineers and pipelines"]):::actor
  traffic(["Application traffic"]):::actor

  subgraph delivery["Provisioning and release"]
    tf["<b>Terraform</b><br/>Infrastructure as code"]
    helm["<b>Helm</b><br/>Workload releases"]
  end

  subgraph env["Azure environment · virtual network"]
    api["<b>Private API server</b><br/>No public endpoint"]:::accent
    subgraph aks["Private AKS cluster"]
      ing["<b>Ingress controller</b><br/>Routes traffic to services"]
      pools["<b>Node pools</b><br/>System and user pools"]
      wl["<b>Workloads</b><br/>PDBs and scheduling rules"]:::accent
    end
  end

  subgraph services["Azure platform services"]
    direction LR
    acr[("<b>Container Registry</b><br/>Images")]:::data
    kv["<b>Key Vault</b><br/>Secrets"]:::data
    st[("<b>Azure Storage</b><br/>Persistent volumes")]:::data
  end

  eng --> api
  tf -- "provisions" --> api
  api -- "manages" --> pools
  helm --> wl
  traffic --> ing
  ing --> wl
  pools --> wl
  wl -.-> services
`,
    narrow: `
  eng ~~~ tf
  traffic ~~~ helm
  api ~~~ ing
  ing ~~~ pools
`,
    size: { wide: [1371, 476], narrow: [483, 1190] },
    components: [
      { name: "Private API server", role: "Kubernetes control plane endpoint, reachable only over private networking" },
      { name: "Node pools", role: "System and user pools that are scaled, upgraded, and retired independently" },
      { name: "Ingress controller", role: "Entry point that routes application traffic to services in the cluster" },
      { name: "Workloads", role: "Applications protected by PodDisruptionBudgets and scheduling rules" },
      { name: "Azure Container Registry", role: "Stores the container images the cluster pulls" },
      { name: "Azure Key Vault", role: "Holds secrets used by workloads" },
      { name: "Azure Storage", role: "Backs persistent volumes for stateful workloads" },
      { name: "Terraform and Helm", role: "Provision the infrastructure and release the workloads" },
    ],
    dataFlow: [
      "Terraform provisions the virtual network, the private cluster, and its node pools.",
      "Engineers and pipelines reach the API server over a private network path.",
      "Helm releases workloads onto the node pools.",
      "Application traffic enters through the ingress controller and is routed to workloads.",
      "Workloads pull images from the registry, read secrets from Key Vault, and mount volumes from Azure Storage.",
    ],
    relationships: [
      "The cluster lives inside the environment's virtual network; nothing in the control plane is exposed publicly.",
      "Each environment is a separate instance of the same design, spread across Azure subscriptions.",
      "Node pool upgrades drain nodes, so PodDisruptionBudgets and scheduling rules decide how workloads move.",
    ],
    related: { label: "Case study: Azure and AKS management", href: "/projects/azure-aks-management/" },
  },
  {
    id: "gitops-pipeline",
    title: "GitHub Actions and ArgoCD GitOps pipeline",
    kind: "target",
    group: "Platform engineering",
    summary:
      "The target delivery model: GitHub Actions builds and tests each change and publishes a container image, the desired state of every environment lives in Git, and ArgoCD keeps the clusters in sync with it.",
    direction: "LR",
    definition: `
  subgraph ci["Continuous integration"]
    repo["<b>Application repository</b><br/>Code push"]
    actions["<b>GitHub Actions</b><br/>Build, test, build image"]
  end

  reg[("<b>Container registry</b><br/>Versioned images")]:::data

  subgraph gitops["GitOps"]
    config["<b>Environment configuration</b><br/>Desired state in Git"]:::accent
    argo["<b>ArgoCD</b><br/>Watches Git, syncs clusters"]:::accent
  end

  subgraph k8s["Kubernetes environments"]
    direction LR
    envdev["Development"]
    envstage["Staging"]
    envprod["Production"]
  end

  repo --> actions
  actions -- "push image" --> reg
  actions -- "update image tag" --> config
  config --> argo
  argo -- "sync" --> k8s
  reg -. "pull" .-> k8s
`,
    size: { wide: [1291, 335], narrow: [334, 837] },
    components: [
      { name: "Application repository", role: "Source code and the workflow definitions that build it" },
      { name: "GitHub Actions", role: "Builds and tests each change, then builds the container image" },
      { name: "Container registry", role: "Stores versioned images for every environment to pull" },
      { name: "Environment configuration", role: "Git repository that declares what runs in each environment" },
      { name: "ArgoCD", role: "Compares clusters with Git and syncs them to the declared state" },
      { name: "Kubernetes environments", role: "Deployment targets, each following its own workflow" },
    ],
    dataFlow: [
      "A change is pushed to the application repository.",
      "GitHub Actions builds and tests the change and builds a container image.",
      "The image is pushed to the container registry.",
      "The new image tag is written to the environment configuration in Git.",
      "ArgoCD detects the change and syncs the matching environment.",
      "The cluster pulls the image from the registry and rolls out the workload.",
    ],
    relationships: [
      "Git is the single source of truth: a deployment is a commit, and a rollback is a revert.",
      "CI never deploys to the clusters directly; ArgoCD pulls the declared state from Git.",
      "Promotion between environments is a change to that environment's configuration.",
    ],
    related: { label: "Case study: CI/CD and GitOps modernization", href: "/projects/cicd-modernization/" },
  },
  {
    id: "elk-observability",
    title: "ELK centralized logging",
    kind: "pattern",
    group: "Platform engineering",
    summary:
      "A self-hosted Elastic stack on Kubernetes. Filebeat ships container logs to Elasticsearch, the ECK operator manages the stack, and Kibana is where engineers search and build dashboards.",
    direction: "LR",
    definition: `
  subgraph sources["Kubernetes workloads"]
    apps["<b>Applications</b><br/>Container logs"]
    fb["<b>Filebeat</b><br/>Collects and ships logs"]
  end

  subgraph elastic["Elastic stack on Kubernetes"]
    eck["<b>ECK operator</b><br/>Manages the stack"]
    es[("<b>Elasticsearch</b><br/>Index, store, search")]:::accent
    kb["<b>Kibana</b><br/>Search and dashboards"]
    pv[("<b>Persistent volumes</b><br/>Index storage")]:::data
  end

  snap[("<b>Snapshot repository</b><br/>Backup and recovery")]:::data
  ops(["Engineers"]):::actor

  apps --> fb
  fb -- "ship logs" --> es
  eck -. "manages" .-> es
  es --> kb
  es --- pv
  kb --> ops
  es -. "snapshots" .-> snap
`,
    narrow: `
  fb ~~~ eck
  pv ~~~ snap
`,
    size: { wide: [1209, 670], narrow: [429, 853] },
    components: [
      { name: "Filebeat", role: "Collects container logs and ships them to Elasticsearch" },
      { name: "Elasticsearch", role: "Indexes, stores, and searches log data" },
      { name: "Kibana", role: "Search, exploration, and dashboards for engineers" },
      { name: "ECK operator", role: "Deploys and manages Elasticsearch and Kibana on Kubernetes" },
      { name: "Persistent volumes", role: "Storage for Elasticsearch indices" },
      { name: "Snapshot repository", role: "Target for backups, as part of recovery planning" },
    ],
    dataFlow: [
      "Applications write logs to their containers.",
      "Filebeat collects the container logs and ships them to Elasticsearch.",
      "Elasticsearch indexes the logs and stores them on persistent volumes.",
      "Engineers search and visualize the logs in Kibana.",
      "Snapshots give Elasticsearch data a recovery path.",
    ],
    relationships: [
      "Elasticsearch is stateful: its health depends on the persistent volumes and the nodes underneath it.",
      "Disk watermarks tie storage to availability, so index growth and retention are managed deliberately.",
      "The ECK operator owns the lifecycle of both Elasticsearch and Kibana.",
    ],
    related: { label: "Case study: Centralized logging and observability", href: "/projects/centralized-logging/" },
  },
  {
    id: "rabbitmq-monitoring",
    title: "RabbitMQ monitoring automation",
    kind: "pattern",
    group: "Platform engineering",
    summary:
      "A Python monitor, packaged as a container and deployed on Kubernetes, polls the RabbitMQ HTTP API for queue and node metrics and sends a notification when a threshold is crossed.",
    direction: "LR",
    definition: `
  subgraph k8s["Kubernetes"]
    thresholds["<b>Thresholds</b><br/>Configuration"]
    monitor["<b>Python monitor</b><br/>Container"]:::accent
  end

  image[("<b>Docker image</b><br/>Monitor build")]:::data

  subgraph rmq["RabbitMQ"]
    direction LR
    api["<b>HTTP API</b><br/>Queue and node metrics"]
    queues["<b>Queues</b><br/>Depth and backlog"]
    nodes["<b>Nodes</b><br/>Disk"]
  end

  notify["<b>Notifications</b><br/>Threshold-based"]
  team(["Engineering team"]):::actor

  thresholds --> monitor
  image -. "deployed as" .-> monitor
  monitor -- "polls" --> rmq
  monitor -- "threshold crossed" --> notify
  notify --> team
`,
    narrow: `
  image ~~~ thresholds
  rmq ~~~ notify
`,
    size: { wide: [1099, 628], narrow: [337, 881] },
    components: [
      { name: "RabbitMQ HTTP API", role: "Exposes queue depth, backlog, and node disk metrics" },
      { name: "Python monitor", role: "Polls the API and compares each metric with its threshold" },
      { name: "Thresholds", role: "Configuration that defines when a queue or node needs attention" },
      { name: "Docker image", role: "Packages the monitor so it deploys like any other workload" },
      { name: "Notifications", role: "Sent to the team when a threshold is crossed" },
    ],
    dataFlow: [
      "The monitor polls the RabbitMQ HTTP API.",
      "It reads queue depth, message backlog, and node disk metrics.",
      "Each value is compared with its configured threshold.",
      "When a threshold is crossed, a notification goes to the team.",
    ],
    relationships: [
      "The monitor is built as a Docker image and runs on Kubernetes like any other workload.",
      "Metrics come from the HTTP API, so the monitor does not need to consume messages to see queue depth.",
      "Thresholds decide when a queue or node needs attention; a notification is sent only when one is crossed.",
    ],
    related: { label: "Case study: RabbitMQ monitoring automation", href: "/projects/rabbitmq-monitoring/" },
  },
  {
    id: "azure-automation",
    title: "Azure infrastructure automation",
    kind: "pattern",
    group: "Platform engineering",
    summary:
      "Scheduled automation for recurring Azure operations. Scripts act on resources across subscriptions and produce reports and notifications, Terraform manages the infrastructure, and Azure Policy enforces governance rules.",
    direction: "TB",
    definition: `
  schedule(["Schedules"]):::actor
  scripts["<b>Automation scripts</b><br/>Python · PowerShell · Azure CLI"]:::accent

  subgraph governance["Provisioning and governance"]
    direction LR
    tf["<b>Terraform</b><br/>Infrastructure as code"]
    policy["<b>Azure Policy</b><br/>Governance rules"]
  end

  subgraph azure["Azure subscriptions"]
    direction TB
    vm["<b>Virtual machines</b><br/>Start and stop"]
    storage[("<b>Storage accounts</b><br/>Container reporting")]:::data
    acr[("<b>Container Registry</b><br/>Tag cleanup")]:::data
    inventory["<b>Resources</b><br/>Inventory"]
  end

  subgraph results["Results"]
    direction TB
    reports["<b>Reports</b>"]
    notify["<b>Notifications</b>"]
  end

  schedule --> scripts
  scripts --> azure
  governance -. "provisions and governs" .-> azure
  azure --> results
`,
    narrow: `
  vm ~~~ acr
  storage ~~~ inventory
`,
    size: { wide: [772, 806], narrow: [364, 853] },
    components: [
      { name: "Automation scripts", role: "Python, PowerShell, and Azure CLI jobs for maintenance and reporting" },
      { name: "Schedules", role: "Trigger the recurring jobs, such as VM start and stop" },
      { name: "Terraform", role: "Keeps the infrastructure itself defined in code" },
      { name: "Azure Policy", role: "Enforces governance rules on resources" },
      { name: "Reports and notifications", role: "Deliver the results of each job to the team" },
    ],
    dataFlow: [
      "A schedule triggers an automation job.",
      "The job acts on Azure resources: starts or stops VMs, reports on storage containers, cleans up registry tags, or collects an inventory.",
      "Results are written to reports.",
      "A notification tells the team what ran and what changed.",
    ],
    relationships: [
      "The same jobs cover resources across multiple Azure subscriptions.",
      "Terraform owns what exists; the scripts handle what happens to it day to day.",
      "Azure Policy applies governance continuously, independent of any scheduled job.",
    ],
    related: { label: "Case study: Azure infrastructure automation", href: "/projects/azure-automation/" },
  },
  {
    id: "multicloud-finops",
    title: "Multi-cloud cost optimization platform",
    kind: "concept",
    group: "Independent products",
    summary:
      "Cost data from Azure, AWS, and Google Cloud Platform is collected, normalized into one model, and analyzed to produce consolidated visibility, account and subscription reports, and optimization insights.",
    direction: "LR",
    definition: `
  subgraph clouds["Cloud platforms"]
    direction LR
    azure["<b>Microsoft Azure</b><br/>Subscriptions"]
    aws["<b>AWS</b><br/>Accounts"]
    gcp["<b>Google Cloud Platform</b><br/>Billing data"]
  end

  subgraph platform["Cost platform"]
    collect["<b>Cost collectors</b><br/>One per cloud"]
    normalize["<b>Normalization</b><br/>Common cost model"]:::accent
    store[("<b>Cost data store</b>")]:::data
    analyze["<b>Analysis</b><br/>Account, subscription, resource"]:::accent
  end

  subgraph outputs["Outputs"]
    direction LR
    visibility["Consolidated cost visibility"]
    reports["Account and subscription reports"]
    insights["Optimization insights"]
  end

  clouds --> collect
  collect --> normalize
  normalize --> store
  store --> analyze
  analyze --> outputs
`,
    size: { wide: [1386, 363], narrow: [207, 1077] },
    components: [
      { name: "Cost collectors", role: "Read cost data from each cloud platform" },
      { name: "Normalization", role: "Maps each provider's cost data onto one common model" },
      { name: "Cost data store", role: "Holds the normalized cost data for analysis" },
      { name: "Analysis", role: "Breaks cost down by account, subscription, and resource" },
      { name: "Outputs", role: "Consolidated visibility, reports, and optimization insights" },
    ],
    dataFlow: [
      "Collectors read cost data from Azure, AWS, and Google Cloud Platform.",
      "The data is normalized into a common cost model.",
      "Normalized data is kept in the cost data store.",
      "Analysis breaks cost down by account, subscription, and resource.",
      "Results surface as consolidated views, reports, and optimization insights.",
    ],
    relationships: [
      "Each cloud has its own collector, so providers stay independent of one another.",
      "Everything downstream of normalization works on one model, whatever the source cloud.",
      "Reports and insights are different views of the same analyzed data.",
    ],
    related: { label: "Product: Multi-Cloud Cost Optimization", href: "/products/multicloud-finops/" },
  },
  {
    id: "dbshift",
    title: "DBShift migration architecture",
    kind: "concept",
    group: "Independent products",
    summary:
      "A migration job names a source and a target. Source connectors read from the source platform, the migration engine transfers the data, and target connectors write it to the destination.",
    direction: "LR",
    definition: `
  subgraph sources["Sources"]
    direction LR
    sdb[("<b>Databases</b><br/>MySQL · PostgreSQL · SQL Server")]:::data
    ses[("<b>Elasticsearch</b>")]:::data
    sobj[("<b>Object storage</b><br/>Azure Storage · S3 · MinIO")]:::data
  end

  subgraph dbshift["DBShift"]
    job["<b>Migration job</b><br/>Source, target, scope"]
    sconn["<b>Source connectors</b><br/>Read"]
    engine["<b>Migration engine</b><br/>Transfer"]:::accent
    tconn["<b>Target connectors</b><br/>Write"]
    progress["<b>Progress and logs</b>"]
  end

  subgraph targets["Targets"]
    direction LR
    tdb[("<b>Databases</b>")]:::data
    tes[("<b>Elasticsearch</b>")]:::data
    tobj[("<b>Object storage</b>")]:::data
  end

  sources --> sconn
  job --> engine
  sconn --> engine
  engine --> tconn
  engine --> progress
  tconn --> targets
`,
    size: { wide: [1174, 575], narrow: [347, 1131] },
    components: [
      { name: "Migration job", role: "Defines the source, the target, and what to move" },
      { name: "Source connectors", role: "Read from databases, Elasticsearch, and object storage" },
      { name: "Migration engine", role: "Transfers data from source connectors to target connectors" },
      { name: "Target connectors", role: "Write to the destination platform" },
      { name: "Progress and logs", role: "Show what a migration has done and where it is" },
    ],
    dataFlow: [
      "A migration job defines the source, the target, and the scope.",
      "A source connector reads from the source platform.",
      "The migration engine transfers the data.",
      "A target connector writes it to the destination.",
      "Progress and logs record what happened.",
    ],
    relationships: [
      "Connectors isolate platform-specific behavior, so the engine stays the same for every source and target.",
      "Databases, Elasticsearch, and object storage share one job model.",
      "Supported platforms: MySQL, PostgreSQL, Microsoft SQL Server, Elasticsearch, Azure Storage, Amazon S3, and MinIO.",
    ],
    related: { label: "Product: DBShift", href: "/products/dbshift/" },
  },
  {
    id: "kubesave",
    title: "KubeSave cost analysis architecture",
    kind: "concept",
    group: "Independent products",
    summary:
      "Resource utilization from Kubernetes clusters is combined with infrastructure cost to produce cluster and namespace cost analysis and optimization recommendations.",
    direction: "LR",
    definition: `
  subgraph k8s["Kubernetes clusters"]
    direction LR
    usage["<b>Resource utilization</b><br/>Requested and used"]
    scope["<b>Clusters and namespaces</b><br/>Where workloads run"]
  end

  cost[("<b>Infrastructure cost</b><br/>Cost inputs")]:::data

  subgraph kubesave["KubeSave"]
    collect["<b>Collector</b><br/>Gathers cluster data"]
    analyze["<b>Cost analysis</b><br/>Cluster and namespace"]:::accent
    recommend["<b>Recommendations</b><br/>Optimization"]:::accent
  end

  views["<b>Cost visibility</b><br/>Insights for teams"]
  team(["Engineering teams"]):::actor

  k8s --> collect
  collect --> analyze
  cost --> analyze
  analyze --> recommend
  recommend --> views
  views --> team
`,
    size: { wide: [1348, 407], narrow: [360, 863] },
    components: [
      { name: "Collector", role: "Gathers resource utilization from clusters and namespaces" },
      { name: "Infrastructure cost", role: "Cost inputs for the infrastructure the clusters run on" },
      { name: "Cost analysis", role: "Attributes cost to clusters and namespaces" },
      { name: "Recommendations", role: "Turns utilization and cost into optimization suggestions" },
      { name: "Cost visibility", role: "Where engineering teams read the results" },
    ],
    dataFlow: [
      "The collector gathers resource utilization from Kubernetes clusters.",
      "Utilization is combined with infrastructure cost.",
      "Cost is analyzed by cluster and by namespace.",
      "Recommendations highlight where resources can be optimized.",
      "Teams read the results as cost visibility and insights.",
    ],
    relationships: [
      "Cost attribution depends on both utilization and infrastructure cost; neither is enough alone.",
      "Namespaces are the unit that maps infrastructure cost back to teams.",
      "Recommendations come from the same analysis that drives the cost views.",
    ],
    related: { label: "Product: KubeSave", href: "/products/kubesave/" },
  },
  {
    id: "uptime-monitoring",
    title: "Uptime monitoring architecture",
    kind: "concept",
    group: "Independent products",
    summary:
      "Configured checks probe endpoints and services. Results determine the health of each service, feed the monitoring dashboards, and trigger incident notifications when a target becomes unavailable.",
    direction: "LR",
    definition: `
  subgraph uptime["Uptime Monitoring"]
    checks["<b>Check configuration</b><br/>What to monitor"]
    runner["<b>Check runner</b><br/>Availability checks"]:::accent
    results[("<b>Check results</b>")]:::data
    health["<b>Service health</b><br/>Current state"]:::accent
  end

  targets["<b>Monitored targets</b><br/>Endpoints and services"]

  notify["<b>Incident notifications</b>"]
  dash["<b>Monitoring dashboards</b>"]
  team(["Engineering team"]):::actor

  checks --> runner
  runner -- "checks" --> targets
  runner --> results
  results --> health
  health -- "unavailable" --> notify
  health --> dash
  notify --> team
  dash --> team
`,
    narrow: `
  notify ~~~ dash
`,
    size: { wide: [1364, 370], narrow: [407, 781] },
    components: [
      { name: "Check configuration", role: "Defines which endpoints and services are monitored" },
      { name: "Check runner", role: "Runs availability checks against each target" },
      { name: "Monitored targets", role: "The endpoints and services being checked" },
      { name: "Check results", role: "The record of every check" },
      { name: "Service health", role: "The current state of each service, derived from check results" },
      { name: "Incident notifications", role: "Tell the team when a target becomes unavailable" },
      { name: "Monitoring dashboards", role: "Show availability and service health" },
    ],
    dataFlow: [
      "Check configuration defines the endpoints and services to monitor.",
      "The check runner runs availability checks against each target.",
      "Every result is recorded.",
      "Service health is derived from the results.",
      "A target that becomes unavailable triggers an incident notification.",
      "Dashboards show availability and service health.",
    ],
    relationships: [
      "Monitored targets sit outside the product; the check runner only observes their availability.",
      "Notifications and dashboards are both driven by service health, so they describe the same state.",
      "Service health is derived state: it changes only when check results change.",
    ],
    related: { label: "Product: Uptime Monitoring", href: "/products/uptime-monitoring/" },
  },
];

export function getDiagram(id: string) {
  return diagrams.find((diagram) => diagram.id === id);
}
