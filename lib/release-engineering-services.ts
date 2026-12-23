import type { IndustryItem } from "./elevro-data";

export const releaseChallenges = [
  {
    title: "Production gets a different build",
    text: "A fresh build after testing can pick up a new dependency. We store the tested package and check its checksum again before deployment.",
  },
  {
    title: "Approvals stall in chat",
    text: "Reviewers spend the release window tracking down results. We put failed tests, approved exceptions and the decision owner together on the release record.",
  },
  {
    title: "Rollback fails after a database change",
    text: "The previous build still reads a column the new one drops. We test both versions against the migrated data and keep the column until the rollback window closes.",
  },
];

export const releasePlans = [
  [
    "Cloud services and APIs",
    "Compare error rates and latency between the canary and the stable version. Check that both versions can read the updated data.",
    "A canary deployment policy with thresholds for pausing the rollout, routing traffic back and verifying recovery.",
  ],
  [
    "Mobile applications",
    "Test the new app against the current API and the new API against older apps that customers still use.",
    "A compatibility matrix and a phased store release plan, including how to disable a feature while a corrected build awaits review.",
  ],
  [
    "Firmware and SDKs",
    "Match each image to its board revision. Test interrupted updates on hardware and confirm the running version after restart.",
    "A package manifest for each target, hardware test reports and a recovery procedure for devices that fail to update.",
  ],
] as const;

export const firmwareChecks = [
  {
    title: "Build the SDK for each target",
    text: "Record the board revision, toolchain and radio configuration alongside each image. Package the matching libraries and sample apps with the SDK.",
  },
  {
    title: "Validate the package on hardware",
    text: "Flash the candidate onto a matching board. Run hardware-in-the-loop tests for boot, pairing and reconnection. Save the serial logs and test results under the build ID.",
  },
  {
    title: "Rehearse a field update",
    text: "Interrupt a firmware-over-the-air (FOTA) update on a test unit. Check which version boots, whether settings survive and what the device reports when it reconnects.",
  },
];

export const industryChecks: Record<IndustryItem["slug"], string> = {
  "consumer-electronics": "Check that older companion apps can still pair, change settings and reconnect after a device update.",
  "healthcare-medtech": "Replay a wearable’s offline readings after an app upgrade and check timestamps, units and duplicate records.",
  "ecommerce-retail": "Test a checkout that starts before deployment and finishes afterwards. Verify that payment retries create only one order.",
  "automotive-infotainment": "Run phone projection, call and media tests across supported head units before approving a new infotainment build.",
  "smart-home-iot-matter": "Update a hub while some devices stay on older firmware. Verify Matter commissioning, commands and status reports.",
  "cloud-saas-platforms": "Release an API change to a pilot group and compare errors and latency by tenant before expanding the rollout.",
};

export const engagementModels = [
  {
    title: "Assessment and roadmap",
    text: "Share the pipeline and logs from a release that ran late or failed. We trace the delay and identify which checks could have caught the problem earlier.",
    outcome: "A prioritized plan with owners and acceptance criteria.",
  },
  {
    title: "Pilot or implementation",
    text: "Choose one service, app or device family. We build the pipeline alongside your current process and rehearse deployment and recovery with your engineers.",
    outcome: "A working pipeline, test records and a rollout runbook.",
  },
  {
    title: "Ongoing release support",
    text: "Set a release calendar and agree on who handles failures. We maintain runners, investigate regressions and coordinate approvals across teams.",
    outcome: "A readiness report for each release and a record of open risks.",
  },
];

export const releaseFaqs = [
  {
    question: "Can we start with a review of our current release process?",
    answer: "Yes. Choose one recent release and walk us through the pipeline, test results and deployment record. We identify manual steps, missing checks and recovery risks, then recommend which changes to make first.",
  },
  {
    question: "Can you work with our existing CI/CD tools?",
    answer: "Yes. We review your runners, artifact storage and deployment permissions first. We can add missing checks to your current pipeline and keep the existing review and approval workflow.",
  },
  {
    question: "Can you introduce a new pipeline while we keep shipping?",
    answer: "We can run a pilot on the same revisions as your current pipeline, with production deployment disabled in the pilot. Your team compares packages, test results and build times before deciding when to switch.",
  },
  {
    question: "What hardware do you need for a firmware release pilot?",
    answer: "We agree on a representative set of board revisions, a known working image and access to a test bench. For remote testing, we also need a way to flash, restart and capture logs from each target.",
  },
  {
    question: "Who approves a production release?",
    answer: "Your team sets the approval policy and names the people who can authorize a rollout or an exception. We configure those controls in the pipeline and attach the test results and approval history to each release candidate.",
  },
  {
    question: "Can Elevro support releases after the initial implementation?",
    answer: "We can hand over the pipeline and run a release rehearsal with your engineers, or stay involved across release cycles to maintain automation, investigate failed builds and coordinate deployments.",
  },
  {
    question: "What does our team receive at handover?",
    answer: "For a pipeline implementation, we hand over the versioned configuration, build instructions, release checklist and recovery runbook. Your engineers use these to reproduce a build and rehearse a release with us.",
  },
  {
    question: "What determines the cost of a release engineering engagement?",
    answer: "Scope depends on the number of applications, hardware variants and environments, the checks already in place and the support you need during rollout. We can estimate a single pipeline first, then scope the remaining products separately.",
  },
];
