import { serviceLinks } from "../service-catalog";
import type { ServiceGuide } from "./types";

export const aiGuide: ServiceGuide = {
  headline: ["AI Engineering Services", "for Products & Workflows"],
  illustration: "ai-evaluation",
  alt: "An AI assistant checks two versions of a returns policy, cites the current source and sends an exception to a reviewer.",
  action: "Discuss your AI use case",
  scope: "What does AI engineering involve?",
  example: [
    "Which policy applies to this return?",
    "A support assistant finds two versions of a policy. The right answer depends on the purchase date and region. If the order falls outside the documented rules, a reviewer needs the original request and both sources.",
  ],
  problemsTitle: "Where AI prototypes fall short in production",
  problems: [
    ["The demo covers only easy inputs", "Build an evaluation set with incomplete requests, rare cases and examples where the right response is to ask for help."],
    ["A fluent answer uses outdated evidence", "Track document versions and permissions. Check each answer against the passages that support it."],
    ["The model slows the workflow", "Measure retrieval, inference and review time separately. Compare the full task with the process people use today."],
  ],
  capabilitiesTitle: "Machine learning and generative AI development",
  deliverables: [
    ["Use-case and data assessment", "Decision map, data gaps and a baseline for comparison", "Product owners and domain experts"],
    ["AI proof of concept", "Working model or assistant, sample inputs and documented limitations", "Product and engineering teams"],
    ["Evaluation suite", "Held-out examples, expected behavior and a breakdown of errors", "Model owners and quality engineers"],
    ["Integrated AI feature", "Versioned API, runtime configuration and fallback behavior", "Application and platform teams"],
    ["Monitoring and review plan", "Quality signals, cost limits, review rules and rollback steps", "Operations and business owners"],
  ],
  comparison: {
    title: "When to use rules, machine learning or generative AI",
    headers: ["Approach", "A good fit", "How to evaluate it"],
    rows: [
      ["Business rules", "Apply an explicit threshold or route a request by a known policy.", "Test boundary values, exceptions and changes to the rule."],
      ["Predictive ML", "Rank likely defects or flag an unusual pattern in event data.", "Review missed positives and false alarms against a simple baseline."],
      ["Retrieval-augmented generation (RAG)", "Answer questions from a changing set of approved documents.", "Check whether retrieval found the right evidence and the answer follows it."],
      ["Generative AI", "Draft a summary, extract fields or propose test scenarios for review.", "Compare factual accuracy, omissions and reviewer effort with the current process."],
    ],
  },
  walkthrough: {
    title: "How a knowledge assistant handles a policy exception",
    steps: [
      ["Find the context", "Identify the order date and region. Ask for missing details before selecting a policy."],
      ["Retrieve evidence", "Search only the documents the user can access and select the applicable revision."],
      ["Check the draft", "Compare the proposed answer with the source passages and include references."],
      ["Route exceptions", "Send conflicting or unsupported cases to a person with the relevant evidence attached."],
    ],
  },
  operations: {
    title: "Model evaluation and production monitoring",
    checks: [
      ["Before a release", "Replay the same evaluation set after a model, prompt or retrieval change. Review regressions by task and user group."],
      ["During rollout", "Sample answers for human review and track error rates, response time and cost per completed task."],
      ["When results change", "Trace failures to data, retrieval or model changes. Restore the previous version where needed and add reviewed examples to the suite."],
    ],
  },
  industries: {
    "ecommerce-retail": "Classify support requests and draft replies from the relevant order and policy.",
    "cloud-saas-platforms": "Help customers search account-specific documentation while respecting tenant permissions.",
    "smart-home-iot-matter": "Group device events by firmware version to flag unusual behavior after an update.",
    "automotive-infotainment": "Cluster similar test failures and surface traces for engineering review.",
  },
  engagements: [
    ["Feasibility assessment", "Compare a proposed AI feature with the existing workflow using a small set of representative inputs."],
    ["Evaluated pilot", "Build one working integration and agree on which errors, costs and delays would block deployment."],
    ["Production engineering", "Manage model updates, evaluation runs, feedback and integration changes alongside your product team."],
  ],
  practiceTitle: "Examples of AI in engineering workflows",
  practice: { examples: [
    ["Regression prioritization", "A model ranks tests using changed components and past failures. Required checks always run. Periodic full-suite runs reveal failures the ranking missed."],
    ["Incident triage", "An assistant groups alerts by service and recent deployment. It links each hypothesis to a trace so the on-call engineer can investigate."],
    ["Requirements review", "An assistant compares requirement revisions and proposes changes to the affected acceptance tests. A reviewer checks the changes before approval."],
  ] },
  strengths: [
    ["A baseline before a build", "We compare AI with a simpler approach so the team can decide if the improvement justifies the operating cost."],
    ["Product and model ownership", "Application engineers and model developers agree on how the interface handles uncertainty, timeouts and escalation."],
    ["Repeatable evaluation", "A versioned test set makes the effect of a prompt, data or model change visible to reviewers."],
  ],
  faq: [
    { question: "How do we choose our first AI use case?", answer: "Start with a specific decision or task, its current cost and a sample of typical and difficult inputs. Define what a useful result looks like and which mistakes would rule out deployment." },
    { question: "Do we need to train a custom model?", answer: "Often an existing model, retrieval over approved documents or a small set of rules is enough for a pilot. We consider training when the evaluation shows a persistent gap and suitable data is available." },
    { question: "Can models run on our own infrastructure?", answer: "Yes. We compare local and cloud deployment using your data policies, expected traffic, latency targets, hardware capacity and operating budget." },
    { question: "How do you test generative AI answers?", answer: "We check factual support, completeness and behavior when evidence is missing or contradictory. Domain reviewers score representative outputs. We repeat the evaluation when prompts, documents or models change." },
    { question: "How does a product handle a low-confidence result?", answer: "The fallback depends on the task. It might ask for clarification, use a deterministic rule or refer the case to a reviewer. We test that path alongside the normal response." },
    { question: "Can AI features integrate with existing software?", answer: "Yes. We can add an inference API, a background task or an assistant to an existing application, support tool or CI pipeline. We define permissions, response times and failure handling with the team that owns that workflow." },
  ],
  related: [serviceLinks.digital, serviceLinks.quality, serviceLinks.cloud],
  articles: ["ai-based-testing-for-modern-product-teams", "how-generative-ai-is-transforming-software-quality-assurance", "aiops-vs-devops"],
  contact: ["Which decision could AI help your team make?", "Describe the current task, what information is available and which errors matter most. We’ll suggest a baseline and a pilot your team can evaluate."],
};
