import {
  Activity, AppWindow, Blocks, Boxes, Braces, BrainCircuit,
  Cable, CheckCheck, CircuitBoard, ClipboardCheck,
  Cloud, CloudCog, Compass, Cpu, Database, Factory, FileCode2,
  FlaskConical, Gauge, GitBranch, GitPullRequest, HardDrive, Layers3,
  LayoutTemplate, ListChecks, Network, Package, Radio, Rocket, Route,
  Server, Settings2, ShieldCheck, SlidersHorizontal,
  TestTubeDiagonal, Undo2, UsersRound, Workflow, Wrench,
} from "lucide-react";
import { automationSections, serviceLinks, type ServiceSlug } from "./service-catalog";
import type { EngineeringRoadmap } from "./roadmap-types";
import { strategyStages } from "./strategy-roadmap";

export const serviceRoadmaps: Record<ServiceSlug, EngineeringRoadmap> = {
  [serviceLinks.strategy.slug]: {
    id: "strategy-roadmap", title: "From Product Idea to Build Plan in Four Stages",
    stages: strategyStages.map(stage => ({ ...stage, diagram: { kind: "strategy", stage: stage.id } })),
  },
  [serviceLinks.hardware.slug]: {
    id: "hardware-roadmap", title: "Our 4-Stage Hardware Engineering Process",
    stages: [
      {
        id: "system", label: "Define the system", title: "1. Define the System", icon: CircuitBoard,
        scope: ["Map power, sensors, connectivity and enclosure constraints.", "Compare components against size, cost, availability and power budget."],
        tools: ["System block diagrams", "Power budgets", "Bill of materials"],
        outcome: "A block diagram, power budget and initial BOM to guide embedded hardware development.",
        diagram: { kind: "board", left: ["Power", "Sensors"], center: "MCU", right: ["Radio", "Audio"], alt: "Example board architecture connecting power and sensors to a microcontroller, radio and audio interface." },
      },
      {
        id: "pcb", label: "Design the PCB", title: "2. Design the PCB", icon: Layers3,
        scope: ["Capture the schematic and route signal, power and ground connections.", "Review antenna clearance, connectors and mechanical fit before fabrication."],
        tools: ["ECAD schematics", "PCB layout", "Design-rule checks"],
        outcome: "Reviewed schematics, board layout and files for a prototype build.",
        diagram: { kind: "layers", nodes: [["Components & pads", Cpu], ["Signal routing", Route], ["Power & ground", CircuitBoard]], alt: "A conceptual PCB stack shows mounted parts above signal routes and power and ground planes." },
      },
      {
        id: "bring-up", label: "Bring up the board", title: "3. Bring Up the Board", icon: Activity,
        scope: ["Power up the board in stages and check rails, clocks and resets.", "Use diagnostic firmware to check interfaces and record timing and current draw."],
        tools: ["Bench supply", "Oscilloscope", "Logic analyzer"],
        outcome: "A working prototype with interface measurements and a bring-up record.",
        diagram: { kind: "instrument", source: ["Board", CircuitBoard], channels: ["Power rail", "Clock"], alt: "A prototype board is connected to instruments to check its supply rail and clock signal." },
      },
      {
        id: "production-test", label: "Prepare production", title: "4. Prepare Production", icon: Factory,
        scope: ["Verify test point access, programming fixtures and end-of-line checks on pilot units.", "Record acceptance limits and a rework path for boards that miss them."],
        tools: ["Test fixtures", "Programming jigs", "Assembly checks"],
        outcome: "A manufacturing handoff with a repeatable programming and test plan.",
        diagram: { kind: "gate", input: "Assembly", check: "Test", pass: "Pass", retry: "Rework", alt: "The assembled board goes through a fixture test and is either accepted or sent for rework." },
      },
    ],
  },
  [serviceLinks.embedded.slug]: {
    id: "device-software-roadmap", title: "From First Boot to Field Updates in Four Stages",
    stages: [
      {
        id: "boot", label: "Boot the board", title: "Start the firmware on target hardware", icon: Cpu,
        scope: ["Bring up the boot path, clocks and memory on the first board.", "Use serial logs and a debugger to verify startup and reset behavior."],
        tools: ["Board support packages", "JTAG/SWD", "UART logs"],
        outcome: "A repeatable first boot and a board support package engineers can build on.",
        diagram: { kind: "path", nodes: [["Reset", Undo2], ["Bootloader", HardDrive], ["Firmware", Cpu]], alt: "Reset transfers control to the bootloader, which starts the target firmware." },
      },
      {
        id: "drivers", label: "Build device software", title: "Turn peripherals into product features", icon: Braces,
        scope: ["Develop drivers, RTOS tasks and SDK interfaces for sensors, control or audio.", "Verify timing and power states against the device requirements."],
        tools: ["FreeRTOS", "Embedded Linux", "I²C, SPI and UART"],
        outcome: "Firmware and SDK interfaces that expose verified device functions.",
        diagram: { kind: "layers", nodes: [["Application & SDK", Boxes], ["OS services", Layers3], ["Peripheral drivers", Cable]], alt: "The application and SDK use operating-system services and drivers to reach physical peripherals." },
      },
      {
        id: "connect", label: "Connect the device", title: "Take a device through commissioning and control", icon: Radio,
        scope: ["Integrate wireless protocols such as BLE, Wi-Fi, Thread or Matter.", "Check pairing, telemetry, commands and reconnection across the app or gateway."],
        tools: ["Protocol traces", "Matter commissioning", "MQTT"],
        outcome: "A working device-to-app or device-to-cloud flow with recovery behavior verified.",
        diagram: { kind: "loop", nodes: [["Device", Cpu], ["Gateway", Radio], ["Cloud", Cloud]], alt: "Telemetry travels from the device through a gateway to the cloud. Control commands return to the device." },
      },
      {
        id: "update", label: "Update in the field", title: "Deliver firmware with a recovery path", icon: Package,
        scope: ["Package versioned firmware for provisioning and over-the-air updates.", "Exercise interrupted updates and recovery on real hardware before rollout."],
        tools: ["FOTA", "Hardware-in-the-loop", "Boot logs"],
        outcome: "A tested firmware update, provisioning workflow and recovery procedure.",
        diagram: { kind: "gate", input: "Firmware", check: "Boot OK?", pass: "Keep", retry: "Recover", alt: "After an update the device tests the new firmware and either keeps it or enters recovery." },
      },
    ],
  },
  [serviceLinks.digital.slug]: {
    id: "digital-roadmap", title: "From product discovery to production",
    stages: [
      {
        id: "user-flows", label: "Define the product", title: "Map users, roles and systems", icon: Compass,
        scope: ["Observe how customers, field teams and administrators work today.", "Prototype the main tasks and identify the systems that own the data."],
        tools: ["Figma", "Journey maps", "Acceptance criteria"],
        outcome: "A working prototype, an integration map and a clear scope for the first release.",
        diagram: { kind: "merge", nodes: [["User tasks", UsersRound], ["Access rules", ShieldCheck], ["User flow", Route]], alt: "User tasks and access requirements come together in an agreed application workflow." },
      },
      {
        id: "interfaces", label: "Build web & mobile", title: "Design for each platform", icon: LayoutTemplate,
        scope: ["Build accessible web workspaces and mobile experiences around the same business rules.", "Adapt navigation, offline behavior and device access to each platform."],
        tools: ["TypeScript", "React and Next.js", "iOS and Android SDKs"],
        outcome: "Reusable components and working applications on the target browsers and devices.",
        diagram: { kind: "screens", source: "Design system", alt: "A shared design system supplies reusable patterns for a browser screen and a mobile screen." },
      },
      {
        id: "integrations", label: "Integrate services", title: "Connect the backend, data and APIs", icon: Network,
        scope: ["Define service boundaries, tenant permissions, data models and API contracts.", "Integrate enterprise systems, cloud services and device events. Exercise failure and recovery."],
        tools: ["REST APIs", "API contracts", "SQL and MySQL"],
        outcome: "A documented backend that web, mobile and partner applications can use independently.",
        diagram: { kind: "network", left: ["Web", "Mobile"], center: "API", right: ["Systems", "Devices"], alt: "Web and mobile clients use a shared API to interact with business systems and devices." },
      },
      {
        id: "application-release", label: "Release & evolve", title: "Roll out changes in stages", icon: Rocket,
        scope: ["Test integrations and migrations with supported app, API and firmware versions.", "Monitor task completion, latency and failed syncs as each group moves to the release."],
        tools: ["Browser and device tests", "CI/CD", "Application telemetry"],
        outcome: "A staged release with operational dashboards, rollback steps and a plan for the next iteration.",
        diagram: { kind: "loop", nodes: [["Test", ClipboardCheck], ["Release", Rocket], ["Feedback", Activity]], alt: "Tests precede the application release, and feedback from use informs the next test and development cycle." },
      },
    ],
  },
  [serviceLinks.ai.slug]: {
    id: "ai-roadmap", title: "From use case to a monitored AI feature",
    stages: [
      {
        id: "frame", label: "Frame the use case", title: "Define the decision the AI feature will support", icon: Compass,
        scope: ["Choose a prediction, retrieval or generation task with a measurable goal.", "Review representative data and establish a baseline for comparison."],
        tools: ["Use-case mapping", "Data profiling", "Baseline metrics"],
        outcome: "A scoped use case with suitable data and a measurable success threshold.",
        diagram: { kind: "merge", nodes: [["User task", UsersRound], ["Sample data", Database], ["Baseline", Gauge]], alt: "A user task and representative data define a baseline for the feature." },
      },
      {
        id: "model", label: "Build a prototype", title: "Turn representative inputs into a working model", icon: BrainCircuit,
        scope: ["Prototype predictive models or a generative workflow for the chosen task.", "Connect the model to the data and context it needs at inference time."],
        tools: ["Python", "Machine learning", "Retrieval and prompting"],
        outcome: "A working prototype with inputs and outputs the team can inspect.",
        diagram: { kind: "layers", nodes: [["Product task", ListChecks], ["Model or assistant", BrainCircuit], ["Data & context", Database]], alt: "The prototype connects product behavior to a model and its supporting data or context." },
      },
      {
        id: "evaluation", label: "Evaluate", title: "Test the model against real examples", icon: FlaskConical,
        scope: ["Compare model outputs with the baseline on held-out examples.", "Review failure cases, latency and situations that need human judgment."],
        tools: ["Evaluation sets", "Error analysis", "Human review"],
        outcome: "An evaluation record showing where the feature can be used reliably.",
        diagram: { kind: "gate", input: "Outputs", check: "Review", pass: "Accept", retry: "Refine", alt: "Model outputs are reviewed against evaluation criteria before acceptance or another iteration." },
      },
      {
        id: "deployment", label: "Integrate & monitor", title: "Run the feature where users need it", icon: Workflow,
        scope: ["Integrate inference through a product API or a local deployment.", "Monitor quality, latency and drift, then feed reviewed examples back into evaluation."],
        tools: ["Model APIs", "Local or cloud runtimes", "Quality monitoring"],
        outcome: "An integrated AI feature with operational measures and a review process.",
        diagram: { kind: "loop", nodes: [["Model API", Braces], ["Product", AppWindow], ["Signals", Activity]], alt: "The product calls the model API, and observed quality signals feed back into model evaluation." },
      },
    ],
  },
  [serviceLinks.quality.slug]: {
    id: "quality-roadmap", title: "From product risk to release evidence",
    stages: [
      {
        id: "risk", label: "Plan coverage", title: "Choose what the release must prove", icon: ClipboardCheck,
        scope: ["Map each user journey to device, gateway, cloud and application interfaces.", "Set acceptance criteria for normal operation, degraded networks and recovery."],
        tools: ["Risk-based testing", "Coverage maps", "Acceptance criteria"],
        outcome: "A risk-based test plan covering critical workflows, interfaces and supported versions.",
        diagram: { kind: "merge", nodes: [["User flows", Route], ["Field risks", ShieldCheck], ["Test plan", ClipboardCheck]], alt: "User journeys and field risks determine the coverage of the test plan." },
      },
      {
        id: "framework", label: "Build the framework", title: "Build reusable test automation", icon: Layers3,
        scope: ["Share fixtures, expected outcomes and test data across product variants.", "Connect UI, API and protocol adapters to simulators and physical test rigs."],
        tools: ["Python and Pytest", "Robot Framework", "Reusable adapters"],
        outcome: "One scenario can run against different devices, app versions and environments.",
        diagram: { kind: "layers", nodes: [["Scenarios & fixtures", ListChecks], ["Product adapters", Braces], ["Runners & lab control", Settings2]], alt: "Reusable scenarios call product adapters, while runners and lab controls handle execution." },
        links: [{ label: "Framework components", sectionId: automationSections.framework }],
      },
      {
        id: "execution", label: "Run across platforms", title: "Trace a full product interaction", icon: TestTubeDiagonal,
        scope: ["Run mobile and web workflows against integrated cloud, gateway and firmware builds.", "Match protocol traces and API calls to measurements from hardware-in-the-loop tests."],
        tools: ["Playwright", "Appium", "Device labs and HIL"],
        outcome: "A timeline of the user action, device response and application state.",
        diagram: { kind: "network", left: ["CI build", "Schedule"], center: "Runner", right: ["Apps", "Device lab"], alt: "Builds and scheduled runs trigger a runner that targets applications or a physical device lab." },
        links: [{ label: "Product automation coverage", sectionId: automationSections.coverage }],
      },
      {
        id: "evidence", label: "Gate the release", title: "Review readiness by build and variant", icon: ShieldCheck,
        scope: ["Check functional, performance and regression results against agreed release criteria.", "Use QAOps reports and AI-assisted triage to group failures and assign follow-up tests."],
        tools: ["CI quality gates", "Regression reports", "Defect triage"],
        outcome: "Release owners can see affected versions, unresolved defects and coverage gaps.",
        diagram: { kind: "gate", input: "Evidence", check: "Gate", pass: "Release", retry: "Triage", alt: "The quality gate uses evidence to release the build or send failures for triage." },
      },
    ],
  },
  [serviceLinks.cloud.slug]: {
    id: "cloudops-roadmap", title: "CloudOps Operating Cycle",
    stages: [
      {
        id: "provision", label: "Provision", title: "Define and provision the cloud environment", icon: CloudCog,
        scope: ["Design the network, compute and data services for the workload.", "Version the infrastructure and apply reviewed changes across environments."],
        tools: ["AWS, Azure or Google Cloud", "Terraform", "Infrastructure as code"],
        outcome: "Repeatable cloud environments with an architecture and change history.",
        diagram: { kind: "path", nodes: [["IaC", FileCode2], ["Plan", ListChecks], ["Cloud", Cloud]], alt: "Versioned infrastructure code produces a plan that provisions the cloud environment." },
      },
      {
        id: "operate", label: "Operate", title: "Keep services healthy and recoverable", icon: Server,
        scope: ["Operate managed or containerized workloads and their data dependencies.", "Rehearse backup, restore and routine changes against service runbooks."],
        tools: ["Docker and Kubernetes", "Managed services", "Recovery runbooks"],
        outcome: "An operating platform with documented ownership and recovery steps.",
        diagram: { kind: "layers", nodes: [["Product services", Blocks], ["Runtime & data", Database], ["Cloud infrastructure", Server]], alt: "Product services depend on the runtime, data services and the underlying cloud infrastructure." },
      },
      {
        id: "observe", label: "Observe & respond", title: "Trace a production alert to its cause", icon: Activity,
        scope: ["Correlate service metrics, logs and traces with recent changes.", "Route actionable alerts to an owner and verify recovery after an incident."],
        tools: ["Dashboards", "Distributed tracing", "Incident runbooks"],
        outcome: "An alerting and response workflow tied to real service health.",
        diagram: { kind: "instrument", source: ["Service", Server], channels: ["Latency", "Errors"], alt: "A service supplies latency and error signals to an observability dashboard for incident response." },
      },
      {
        id: "optimize", label: "Optimize & scale", title: "Match capacity and cost to demand", icon: Gauge,
        scope: ["Review utilization, latency and cost against the workload’s targets.", "Right-size resources or tune scaling policies, then measure the effect."],
        tools: ["Cost reports", "Capacity planning", "Autoscaling policies"],
        outcome: "Scaling policies and a cost plan based on observed demand.",
        diagram: { kind: "loop", nodes: [["Measure", Gauge], ["Resize", SlidersHorizontal], ["Verify", CheckCheck]], alt: "Measure demand, adjust capacity and verify the result before the next operating cycle." },
      },
    ],
  },
  [serviceLinks.delivery.slug]: {
    id: "devops-roadmap", title: "DevOps Delivery Pipeline",
    stages: [
      {
        id: "commit", label: "Commit", title: "Connect each change to a build", icon: GitBranch,
        scope: ["Capture the reviewed commit and trigger the right pipeline for the change.", "Pin build inputs so software and firmware builds can be reproduced."],
        tools: ["Git", "Pull requests", "CI triggers"],
        outcome: "A traceable change with a repeatable pipeline entry point.",
        diagram: { kind: "merge", nodes: [["Commit", GitBranch], ["Review", GitPullRequest], ["CI run", Workflow]], alt: "A reviewed commit enters the continuous integration pipeline." },
      },
      {
        id: "build", label: "Build & package", title: "Produce a versioned release candidate", icon: Package,
        scope: ["Build the application, service or firmware in a controlled environment.", "Package artifacts and record the source revision and dependencies."],
        tools: ["GitHub Actions or Jenkins", "Docker", "Artifact registries"],
        outcome: "A versioned artifact that can be promoted across environments.",
        diagram: { kind: "path", nodes: [["Source", FileCode2], ["Build", Wrench], ["Artifact", Package]], alt: "The build converts source code into an identifiable, versioned artifact." },
      },
      {
        id: "verify", label: "Verify & approve", title: "Check the candidate before promotion", icon: ShieldCheck,
        scope: ["Run regression, dependency and release-readiness checks on the same artifact.", "Attach results to the release and apply the required approval policy."],
        tools: ["CI gates", "Test reports", "Release approvals"],
        outcome: "An approved candidate or a clear reason to hold the release.",
        diagram: { kind: "gate", input: "Candidate", check: "Checks", pass: "Approve", retry: "Hold", alt: "A release candidate must pass automated checks and approval before promotion." },
        links: [{ label: "Intelligent quality engineering", href: serviceLinks.quality.href }],
      },
      {
        id: "deploy", label: "Deploy", title: "Roll out the approved artifact in stages", icon: Rocket,
        scope: ["Promote the approved build through staging and a limited rollout.", "Expand to the wider audience once the agreed health checks pass."],
        tools: ["Deployment automation", "Canary releases", "Environment promotion"],
        outcome: "A controlled deployment with the released version recorded at each step.",
        diagram: { kind: "rollout", groups: ["Staging", "Canary", "Production"], alt: "The rollout increases exposure from staging to a canary group and then to production." },
      },
      {
        id: "confirm", label: "Confirm or roll back", title: "Verify production behavior and hand over", icon: CheckCheck,
        scope: ["Compare service health with release criteria and confirm the deployed version.", "Roll back when criteria fail and hand over dashboards and recovery instructions."],
        tools: ["Health checks", "Rollback procedures", "Operational runbooks"],
        outcome: "A verified deployment or a restored version with an auditable release record.",
        diagram: { kind: "gate", input: "Release", check: "Health", pass: "Confirm", retry: "Roll back", alt: "Production health decides whether the deployed version is confirmed or rolled back." },
        links: [{ label: "CloudOps operating cycle", href: serviceLinks.cloud.href }],
      },
    ],
  },
};
