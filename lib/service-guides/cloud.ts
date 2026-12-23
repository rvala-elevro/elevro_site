import { serviceLinks } from "../service-catalog";
import type { ServiceGuide } from "./types";

export const cloudGuide: ServiceGuide = {
  headline: ["Cloud Engineering Services", "& CloudOps"],
  illustration: "cloud-operations",
  alt: "A monitoring dashboard shows processing delays falling as additional workers clear a queue of events.",
  action: "Discuss your platform",
  scope: "How do cloud engineering and CloudOps work together?",
  example: [
    "The API is healthy, but reports are late",
    "Requests return successfully while a queue of background jobs grows. A dashboard that tracks the oldest pending job shows the delay customers experience, even when API response time looks normal.",
  ],
  problemsTitle: "Where cloud platforms become difficult to operate",
  problems: [
    ["Environments drift apart", "Compare deployed settings with versioned infrastructure definitions. Reproduce differences in a test environment before applying a fix."],
    ["Alerts arrive without context", "Connect each alert to the affected user journey, a service owner, recent deployments and the first diagnostic steps."],
    ["Spend grows faster than usage", "Break costs down by workload and compare them with completed transactions, active tenants or processed events."],
  ],
  capabilitiesTitle: "Cloud architecture, development and operations",
  deliverables: [
    ["Cloud architecture", "Service boundaries, data flows and infrastructure decisions", "Architects and engineering leads"],
    ["Versioned infrastructure", "Infrastructure code, environment configuration and setup guide", "Platform engineers"],
    ["Operational dashboards", "Service indicators, alert rules and ownership", "Operations and support teams"],
    ["Recovery runbooks", "Restore procedure, dependencies and rehearsal results", "Incident leads and service owners"],
    ["Capacity and cost plan", "Workload baseline, scaling limits and cost per unit of work", "Engineering and finance leads"],
  ],
  comparison: {
    title: "Choosing a cloud runtime for each workload",
    headers: ["Runtime", "When it fits", "What to measure"],
    rows: [
      ["Managed application services", "Web applications and APIs with standard runtime requirements.", "Latency under load, scaling limits and cost at normal traffic levels."],
      ["Serverless functions", "Short tasks triggered by events, uploads or scheduled jobs.", "Startup delay, concurrency, retries and cost during bursts."],
      ["Containers and Kubernetes", "Long-running services with distinct dependencies or independent scaling needs.", "Resource utilization, rollout behavior and the work required to operate the cluster."],
      ["Virtual machines", "Existing systems that rely on specific operating system settings or software.", "Capacity, patching effort, backup integrity and restore time."],
    ],
  },
  walkthrough: {
    title: "Tracing a delay in event processing",
    steps: [
      ["Detect the delay", "Compare the age of the oldest job with the time users expect to wait for a report."],
      ["Locate the bottleneck", "Trace a delayed event through the worker, database and downstream dependencies."],
      ["Control the backlog", "Add workers only if dependencies have capacity. Limit retries against a struggling downstream service."],
      ["Verify recovery", "Check that the queue drains and reports arrive on time without missing or duplicate records."],
    ],
  },
  operations: {
    title: "Cloud migration and recovery planning",
    checks: [
      ["Map dependencies", "Identify callers, scheduled jobs, data stores and ownership before moving a workload."],
      ["Rehearse cutover", "Run the migration on representative data. Compare records and timings, then test the criteria for switching back."],
      ["Prove recoverability", "Restore a backup in an isolated environment, run a critical journey and compare recovery time and data loss with agreed targets."],
    ],
  },
  industries: {
    "cloud-saas-platforms": "Separate tenant workloads and track service health and usage costs per account.",
    "smart-home-iot-matter": "Manage device enrollment, telemetry, fleet commands and firmware updates.",
    "ecommerce-retail": "Plan for seasonal peaks across catalog, checkout and order fulfillment services.",
    "healthcare-medtech": "Handle delayed uploads and duplicate sensor readings from connected fitness devices.",
  },
  engagements: [
    ["Architecture and cost review", "Inspect one workload, its dependencies and recent operating data to prioritize improvements."],
    ["Platform build or migration", "Provision an environment, move a pilot workload and validate cutover and recovery before expanding."],
    ["Ongoing CloudOps", "Define which services we operate, who responds to alerts and when the team reviews reliability and spend."],
  ],
  practiceTitle: "Cloud operations for a connected device fleet",
  practice: { featured: ["cloud-iot-development"] },
  strengths: [
    ["Architecture informed by operations", "Our engineers define health indicators, failure handling and ownership while designing each service."],
    ["Cost tied to product usage", "We compare infrastructure changes against both service quality and cost per completed task."],
    ["Recovery with a clear owner", "Reviewers see what changed, who can pause a rollout and how to verify that the customer journey has recovered."],
  ],
  faq: [
    { question: "What is the difference between CloudOps and DevOps?", answer: "CloudOps focuses on the health, capacity, recovery and cost of running cloud workloads. DevOps connects development and operations through practices such as automated testing and deployment. Both meet when a release changes production behavior." },
    { question: "Which cloud providers do you support?", answer: "We work with AWS, Microsoft Azure and Google Cloud. We consider your existing services, team experience, data requirements and workload before recommending a runtime or migration path." },
    { question: "Can you work with an existing cloud environment?", answer: "Yes. We can begin with one workload, compare its configuration with infrastructure code and review service health, costs and recent incidents. That assessment helps prioritize the changes." },
    { question: "How do you control cloud costs without hurting performance?", answer: "We compare cost per transaction or workload with latency, throughput and error rates. We then test changes to resource sizes, schedules or scaling policies under representative demand." },
    { question: "How do you test disaster recovery?", answer: "We agree on recovery time and acceptable data loss, restore the required services and data in a separate environment, then run application checks. We record gaps and repeat the exercise after changes." },
    { question: "Do you support cloud platforms for IoT products?", answer: "Yes. We integrate device provisioning, message ingestion, fleet management and firmware update tracking. We also plan for devices that reconnect after a command expires or an update window closes." },
  ],
  related: [serviceLinks.digital, serviceLinks.embedded, serviceLinks.delivery],
  articles: ["cloudops-vs-devops", "aiops-vs-devops", "ci-cd-pipeline-best-practices"],
  contact: ["Which workload needs attention?", "Share the platform, the service your users rely on and the operating issue you want to solve. We’ll suggest a first review or pilot and how to measure the outcome."],
};
