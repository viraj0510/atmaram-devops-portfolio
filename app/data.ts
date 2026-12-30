export const gh = "https://github.com/viraj0510";
export const linked = "https://www.linkedin.com/in/atmaram-korgaonkar";
export const projects = [
  {
    repo: "terraform-eks-cluster",
    title: "Amazon EKS with Terraform",
    kind: "Personal project",
    tags: ["Cloud", "Kubernetes", "Automation"],
    tools: ["Terraform", "AWS", "Kubernetes"],
    intro:
      "A Terraform configuration for an EKS cluster with dedicated networking and a managed Spot node group.",
    problem:
      "An EKS cluster needs subnet IDs from its network. Copying those IDs by hand makes it easy to point a new cluster at the wrong network.",
    solution:
      "I pass the VPC module’s outputs directly into the EKS module. Local values keep the network ranges, availability zones and environment naming together.",
    details: [
      "The VPC configuration separates public, private and internal subnets.",
      "Workers use private subnets. The control plane gets its own internal subnet list.",
      "The managed node group requests two Spot instances and allows up to three. Those values describe the configuration, not live capacity.",
    ],
    flow: ["Terraform", "VPC", "EKS", "Spot nodes"],
    file: "main/eks.tf",
  },
  {
    repo: "argocd-eks-config",
    title: "GitHub sign-in for Argo CD",
    kind: "Personal project",
    tags: ["GitOps", "Cloud", "Kubernetes"],
    tools: ["Argo CD", "GitHub", "NGINX"],
    intro:
      "An EKS access configuration combining HTTPS ingress, GitHub sign-in and role-based permissions.",
    problem:
      "A team sharing Argo CD needs a stable address and a way to grant different permissions to different users.",
    solution:
      "I split the setup into an NGINX Ingress, a Dex connector for GitHub, a certificate issuer and an Argo CD policy. Each part can be reviewed independently.",
    details: [
      "The Ingress routes the configured domain to the HTTPS service.",
      "The Dex connector restricts sign-in to a GitHub organization.",
      "The policy sets read-only access by default and maps a group to a role that can manage repositories and sync apps.",
    ],
    flow: ["GitHub", "Dex", "Argo CD", "RBAC"],
    file: "main/rbac.yml",
  },
  {
    repo: "docker-project-1",
    title: "Jenkins delivery for Django",
    kind: "Community app lab",
    tags: ["CI/CD", "Automation"],
    tools: ["Jenkins", "Docker", "NGINX"],
    intro:
      "A Jenkins pipeline and Docker Compose setup for a community notes app with Django, MySQL and NGINX.",
    problem:
      "Starting the app before MySQL is ready can make migrations fail. Packaging the app also needs a repeatable build process.",
    solution:
      "I used the community notes app to study two pieces of delivery. The Jenkinsfile describes the image build and push, and Compose defines how the services start together.",
    details: [
      "Jenkins stages call shared helpers for checkout, build, Docker Hub push and deployment.",
      "Compose waits for the database health check before starting Django migrations and Gunicorn.",
      "NGINX and the application share a Compose network. The upstream application is credited in the README.",
    ],
    flow: ["GitHub", "Jenkins", "Docker Hub", "Deploy"],
    file: "main/Jenkinsfile",
    docs: true,
  },
  {
    repo: "kubernetes-practice",
    title: "Kubernetes scaling and RBAC",
    kind: "Hands-on lab",
    tags: ["Kubernetes", "Automation"],
    tools: ["Kubernetes", "Helm"],
    intro:
      "Apache deployment manifests for autoscaling, namespace access and reusable Helm charts.",
    problem:
      "Scaling a workload and setting its permissions are separate tasks. Reviewing both in one cluster makes their boundaries clearer.",
    solution:
      "I defined the workload in an Apache namespace alongside a service account, role and binding. A horizontal autoscaler targets the deployment by name.",
    details: [
      "The HPA targets CPU utilization and sets a range of one to five replicas.",
      "Separate manifests make service account permissions easy to inspect.",
      "The Helm directory includes templated deployments, services and ingress resources.",
    ],
    flow: ["CPU metrics", "HPA", "Deployment", "Pods"],
    file: "master/apache/hpa.yml",
  },
  {
    repo: "terraform-multistage-environment",
    title: "Reusable AWS environments",
    kind: "Personal project",
    tags: ["Cloud", "Automation"],
    tools: ["Terraform", "AWS"],
    intro:
      "One Terraform module defines AWS resources for development, staging and production configurations.",
    problem:
      "Maintaining three copies of the same resource definitions can cause environments to drift as the code changes.",
    solution:
      "I call one local infrastructure module three times. Each call supplies its own environment name, instance type and count.",
    details: [
      "The shared module defines EC2 instances, S3 storage and a DynamoDB table.",
      "The development and staging examples request one instance each. The production example requests two.",
      "The environment names indicate configuration targets. This is a personal infrastructure exercise.",
    ],
    flow: ["Inputs", "Module", "EC2", "S3 + DynamoDB"],
    file: "master/main.tf",
  },
  {
    repo: "argocd-demos",
    title: "Argo CD metrics with Prometheus",
    kind: "Forked lab",
    tags: ["Monitoring", "GitOps", "Kubernetes"],
    tools: ["Argo CD", "Prometheus", "Helm"],
    intro:
      "A forked GitOps lab for exposing component metrics and checking Prometheus scrape targets.",
    problem:
      "A healthy deployment can still leave gaps in monitoring when a ServiceMonitor selects the wrong service or port.",
    solution:
      "In this fork I worked with Helm metrics settings and checked the names of the service ports against the ServiceMonitor endpoints.",
    details: [
      "The monitoring values file enables metrics across Argo CD components.",
      "I compared the controller, repository server and API server services with their scrape configuration.",
      "The upstream demos provide the sample applications. My focus was troubleshooting metrics discovery.",
    ],
    flow: ["Argo CD", "Services", "ServiceMonitor", "Prometheus"],
    file: "main/image_updater/argocd-monitoring-values.yaml",
    docs: true,
  },
];
export const skills = [
  ["Cloud & infrastructure", "AWS", "Terraform", "Ansible"],
  ["Containers & orchestration", "Docker", "Kubernetes", "Helm"],
  ["CI/CD & GitOps", "Jenkins", "GitHub Actions", "Argo CD"],
  ["Operations & monitoring", "Prometheus", "Linux", "NGINX"],
  ["Version control", "Git", "GitHub"],
];
export const stages = [
  [
    "Plan",
    "Terraform",
    "Review the network ranges and expected resource changes in a Terraform plan before provisioning.",
  ],
  [
    "Code",
    "Git",
    "Keep application code, manifests and infrastructure definitions under version control.",
  ],
  [
    "Build",
    "Jenkins",
    "Use a Jenkins pipeline to build the notes application image from its Dockerfile.",
  ],
  [
    "Test",
    "Docker",
    "Check that MySQL is ready before Django starts its migrations. Verify that the application responds.",
  ],
  [
    "Release",
    "Docker",
    "Tag an image and publish it to Docker Hub so a deployment can reference it.",
  ],
  [
    "Deploy",
    "Argo CD",
    "Sync the Kubernetes resources declared in Git and inspect the resulting application health.",
  ],
  [
    "Operate",
    "Kubernetes",
    "Check workload rollouts, permissions and autoscaling limits in the cluster.",
  ],
  [
    "Monitor",
    "Prometheus",
    "Check the ServiceMonitor port names and inspect scrape targets for missing metrics.",
  ],
];
