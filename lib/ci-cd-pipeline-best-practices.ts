import type { ResourceDetail, ResourceFaq } from "./resource-details";

const faqs: ResourceFaq[] = [
  {
    "question": "What is the difference between CI and CD?",
    "answer": "CI (Continuous Integration) automatically builds and tests code every time it is committed, so integration problems are caught early. CD stands for either Continuous Delivery, where code is always ready to release with a manual approval, or Continuous Deployment, where every passing change goes to production automatically."
  },
  {
    "question": "How long should a CI/CD pipeline take?",
    "answer": "Try to give developers their first actionable result in under 10 minutes. Measure queue time separately from job duration. If a five-minute build waits 15 minutes for a runner, adding capacity may help more than optimizing the compiler. Longer hardware and end-to-end tests can run in a separate stage before release."
  },
  {
    "question": "What should you check when an unattended CI job reports success?",
    "answer": "Open the test report for the exact commit. Check that the expected suites ran, inspect skipped tests and match the tested artifact digest to the release candidate. Hold the release if a required report is missing, empty or from an earlier run."
  },
  {
    "question": "How do you prevent required CI checks from being bypassed?",
    "answer": "Protect the main branch and require checks on the latest revision. Make the build fail if a required suite collects no tests. Give developers a fast way to reproduce failures and record the approver, reason and follow-up for any emergency exception."
  },
  {
    "question": "What are the key CI/CD metrics to track?",
    "answer": "Track change lead time, deployment frequency, failed deployment recovery time, change fail rate and deployment rework rate for each service. Use queue time, build duration and flaky test rate to investigate where the pipeline slows down."
  },
  {
    "question": "Is Jenkins still relevant?",
    "answer": "Yes. Jenkins remains widely used, especially in large organizations with complex or self-hosted requirements. However, it needs more maintenance than managed platforms, so many teams are moving to GitHub Actions, GitLab CI, or similar tools for simpler day-to-day operations."
  },
  {
    "question": "When should a company outsource CI/CD?",
    "answer": "Outsourcing makes sense when releases are slow or risky, your team lacks DevOps bandwidth, or you are undergoing a migration or compliance push. A specialist partner can set up a reliable pipeline quickly and hand over the knowledge to your team."
  }
];

export const ciCdPipelineBestPractices: ResourceDetail = {
  "type": "blogs",
  "slug": "ci-cd-pipeline-best-practices",
  "category": "DevOps & Quality Engineering",
  "title": "CI/CD Pipeline Best Practices for Faster and More Reliable Releases",
  "excerpt": "Learn CI/CD pipeline best practices to ship faster and safer. See how CI CD automation services and DevOps engineering help you scale releases.",
  "metaTitle": "10 CI/CD Pipeline Best Practices + Release Checklist",
  "metaDescription": "Use this CI/CD checklist to catch skipped tests, speed up builds and verify the artifact you deploy. Follow an API release from pull request to rollback.",
  "answerSummary": {
    "definition": "A green build can hide skipped tests. Use these ten CI/CD best practices to speed up feedback, verify each build and roll back safely.",
    "takeaways": [
      "Run independent checks in parallel and fail the pipeline if a required suite runs zero tests.",
      "Build once and compare the artifact digest at each deployment.",
      "Check a real user outcome during the canary rollout, even when every request returns a success code."
    ]
  },
  "keywords": [
    "CI CD automation services",
    "DevOps and CI CD engineering services",
    "CI/CD pipeline best practices"
  ],
  "articleSeo": {
    "section": "DevOps",
    "organization": {
      "name": "Elevro",
      "url": "https://www.elevro.com",
      "logo": "/elevro-logo.svg"
    }
  },
  "publishedAt": "9 December 2026",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-28",
  "author": {
    "name": "Rahul Vala",
    "role": "Founder & CEO, Elevro Solutions",
    "url": "https://www.linkedin.com/in/rahul-vala-0352993b/",
    "linkedinUrl": "https://www.linkedin.com/in/rahul-vala-0352993b/",
    "bio": [
      "Rahul Vala is an automation architect with over 14 years of experience in quality engineering, test automation and CI/CD across embedded systems, mobile apps and cloud services."
    ]
  },
  "readTime": "10 min read",
  "showBreadcrumbs": true,
  "relatedPostSlugs": [
    "continuous-testing-in-devops",
    "building-cicd-quality-gates-for-embedded-sdks",
    "how-generative-ai-is-transforming-software-quality-assurance"
  ],
  "heroImage": "/resources/blogs/ci-cd-pipeline-best-practices/ci-cd-engineering-workbench.webp",
  "heroImageAlt": "A CI/CD workbench links a laptop and automated checks to a build, a phone, a development board and servers.",
  "heroImageAspectRatio": "16 / 9",
  "heroImageCaption": "This illustration shows how a code change moves through automated checks to a release for an app, a device or a cloud service.",
  "socialImage": {
    "url": "/resources/blogs/ci-cd-pipeline-best-practices/ci-cd-engineering-workbench-1200x630.jpg",
    "width": 1200,
    "height": 630,
    "alt": "A CI/CD workbench links a laptop and automated checks to a build, a phone, a development board and servers."
  },
  "faqs": faqs,
  "sections": [
    {
      "type": "text",
      "paragraphs": [
        "Pick your last production deployment. Can you find the commit, the test results and the exact package that went live? If someone reran the build after staging, the test report may belong to a different package.",
        [
          { "text": "Follow a " },
          { "text": "CI/CD pipeline example", "href": "#ci-cd-pipeline-example" },
          { "text": " from code review to a failed canary, or use the " },
          { "text": "release checklist", "href": "#ci-cd-pipeline-checklist" },
          { "text": " to review your own pipeline." }
        ]
      ]
    },
    {
      "type": "contents",
      "items": [
        {
          "id": "what-is-a-ci-cd-pipeline",
          "label": "What Is a CI/CD Pipeline and Why It Matters"
        },
        {
          "id": "ci-cd-pipeline-best-practices",
          "label": "10 CI/CD Pipeline Best Practices"
        },
        {
          "id": "ci-cd-pipeline-example",
          "label": "CI/CD Pipeline Example for an API Release"
        },
        {
          "id": "common-ci-cd-mistakes",
          "label": "Common CI/CD Mistakes to Avoid"
        },
        {
          "id": "popular-ci-cd-tools",
          "label": "Popular CI/CD Tools Compared"
        },
        {
          "id": "when-to-choose-ci-cd-automation-services",
          "label": "When to Choose CI CD Automation Services"
        },
        {
          "id": "devops-and-ci-cd-engineering-services",
          "label": "How DevOps and CI CD Engineering Services Help"
        },
        {
          "id": "ci-cd-pipeline-checklist",
          "label": "CI/CD Pipeline Checklist"
        },
        {
          "id": "frequently-asked-questions",
          "label": "Frequently Asked Questions"
        },
        {
          "id": "conclusion",
          "label": "Conclusion"
        }
      ]
    },
    {
      "type": "group",
      "title": "What Is a CI/CD Pipeline and Why It Matters",
      "id": "what-is-a-ci-cd-pipeline",
      "sections": [
        {
          "type": "image",
          "src": "/resources/blogs/ci-cd-pipeline-best-practices/software-release-targets.webp",
          "mobileImage": {
            "src": "/resources/blogs/ci-cd-pipeline-best-practices/software-release-targets-mobile.webp",
            "aspectRatio": "8 / 5"
          },
          "alt": "A source branch connects to six release targets labeled Web, Mobile, Desktop, Cloud, Firmware and SDK.",
          "caption": "One change can reach six different targets. Each needs its own checks and release package, such as a web bundle, firmware binary or versioned SDK.",
          "aspectRatio": "16 / 9"
        },
        {
          "type": "text",
          "paragraphs": [
            "A CI/CD pipeline automates the steps that take a code change from a developer’s commit to a tested release."
          ]
        },
        {
          "type": "bullets",
          "items": [
            [
              {
                "text": "Continuous integration (CI)",
                "strong": true
              },
              {
                "text": " checks whether a change works with the rest of the codebase. Each change triggers a build and automated tests."
              }
            ],
            [
              {
                "text": "Continuous delivery (CD)",
                "strong": true
              },
              {
                "text": " keeps a tested build ready for release on demand. With "
              },
              { "text": "continuous deployment", "strong": true },
              { "text": ", the pipeline also deploys each passing change to production automatically." }
            ]
          ]
        },
        {
          "type": "text",
          "paragraphs": [
            "For example, a backend API can deploy several times a day while an older mobile app remains in use for months. A contract test can catch an incompatible API change before it reaches those users."
          ]
        }
      ]
    },
    {
      "type": "group",
      "title": "CI/CD Pipeline Best Practices",
      "id": "ci-cd-pipeline-best-practices",
      "sections": [
        {
          "type": "group",
          "title": "Commit Small and Commit Often",
          "sections": [
            {
              "type": "text",
              "paragraphs": [
                "Large, long-lived branches create painful merges and risky releases. Use trunk-based development or short-lived branches, and merge small changes at least once a day. Small changes are easier to review, easier to test, and far easier to roll back."
              ]
            }
          ]
        },
        {
          "type": "group",
          "title": "Automate Everything You Can",
          "sections": [
            {
              "type": "text",
              "paragraphs": [
                "Automate builds, tests, packaging, environment setup and deployment. Keep the pipeline definition in version control. Require checks on the latest commit so a new push cannot inherit a passing result from an earlier revision. Reserve manual approval for decisions that need human judgment."
              ]
            }
          ]
        },
        {
          "type": "group",
          "title": "Keep Your Builds Fast",
          "sections": [
            {
              "type": "image",
              "src": "/resources/blogs/ci-cd-pipeline-best-practices/parallel-ci-job-times.webp",
              "mobileImage": {
                "src": "/resources/blogs/ci-cd-pipeline-best-practices/parallel-ci-job-times-mobile.webp",
                "aspectRatio": "3 / 2"
              },
              "alt": "Five CI jobs take 17 minutes in sequence or 5 in parallel. The build takes 5 minutes, unit tests 3, SAST 4, SCA 2 and secret scanning 3.",
              "caption": "In this example, running all five checks together cuts feedback time from 17 minutes to 5. The merge waits for all five to pass. Times exclude queue and startup delays.",
              "aspectRatio": "16 / 9"
            },
            {
              "type": "text",
              "paragraphs": [
                "Slow checks are more likely to be bypassed when developers face a deadline. Try to give them actionable CI feedback in under 10 minutes. Measure time spent waiting for a runner separately from time spent running the jobs."
              ]
            },
            {
              "type": "bullets",
              "items": [
                "Cache dependencies and build layers with keys that change when their inputs change.",
                "Run independent jobs in parallel when runner capacity allows.",
                "Run affected tests first and keep the full required suite as a release gate.",
                "Check runner capacity if jobs spend more time queued than running."
              ]
            }
          ]
        },
        {
          "type": "group",
          "title": "Shift Testing Left",
          "sections": [
            {
              "type": "text",
              "paragraphs": [
                [
                  {
                    "text": "Run fast unit and contract tests on pull requests. Use integration tests for dependencies and end-to-end tests for critical user journeys. If a test directory moves and the runner discovers zero tests, fail the required job and show the missing suite in the report. For help designing these checks, explore our "
                  },
                  {
                    "text": "intelligent quality engineering",
                    "href": "/services/intelligent-quality-engineering"
                  },
                  {
                    "text": " services."
                  }
                ]
              ]
            }
          ]
        },
        {
          "type": "group",
          "title": "Use Infrastructure as Code",
          "sections": [
            {
              "type": "text",
              "paragraphs": [
                [
                  { "text": "Define infrastructure in version control with Terraform, Pulumi or CloudFormation. Review the proposed changes before applying them. Ask your " },
                  { "text": "cloud engineering", "href": "/services/cloud-engineering" },
                  { "text": " team to document intentional differences between staging and production, such as replica counts and resource limits." }
                ]
              ]
            }
          ]
        },
        {
          "type": "group",
          "title": "Build Once, Deploy Everywhere",
          "sections": [
            {
              "type": "image",
              "src": "/resources/blogs/ci-cd-pipeline-best-practices/one-build-three-environments.webp",
              "mobileImage": {
                "src": "/resources/blogs/ci-cd-pipeline-best-practices/one-build-three-environments-mobile.webp",
                "aspectRatio": "8 / 5"
              },
              "alt": "One signed build with the same digest goes to three environments, development, staging and production.",
              "caption": "Verify the same digest in all three environments and supply configuration at deployment. The illustration shows a shortened SHA-256 digest.",
              "aspectRatio": "16 / 9"
            },
            {
              "type": "text",
              "paragraphs": [
                "Build one release artifact per target. Record its digest, a fingerprint of the file contents, alongside the commit and test report. Promote the same artifact through development, staging and production. A version tag can move, so verify the digest before each deployment.",
                [
                  { "text": "For an embedded example, see how our " },
                  { "text": "GitLab CI pipeline for a Wi-Fi and BLE SDK", "href": "/resources/case-studies/embedded-sdk-ci-cd-wifi-ble" },
                  { "text": " links each board variant to its binary and hardware test results." }
                ]
              ]
            }
          ]
        },
        {
          "type": "group",
          "title": "Build Security Into the Pipeline",
          "sections": [
            {
              "type": "text",
              "paragraphs": [
                "Give each job only the permissions it needs. Keep production credentials out of pull request builds. For each of these checks, decide which findings should block a release."
              ]
            },
            {
              "type": "bullets",
              "items": [
                "Static analysis (SAST) on every commit",
                "Dependency and license scanning",
                "Container image scanning",
                "Secrets detection",
                "Dynamic testing (DAST) on staging environments"
              ]
            },
            {
              "type": "text",
              "paragraphs": [
                "Give each blocking finding an owner. If you grant an exception, record why it is acceptable and when the team will review it."
              ]
            }
          ]
        },
        {
          "type": "group",
          "title": "Use Feature Flags and Progressive Delivery",
          "sections": [
            {
              "type": "image",
              "src": "/resources/blogs/ci-cd-pipeline-best-practices/canary-and-stable-traffic-split.webp",
              "mobileImage": {
                "src": "/resources/blogs/ci-cd-pipeline-best-practices/canary-and-stable-traffic-split-mobile.webp",
                "aspectRatio": "8 / 5"
              },
              "alt": "A tablet shows 100 requests. Five amber dots represent 5% sent to the canary and 95 teal dots represent 95% sent to the stable version.",
              "caption": "In this rollout example, the canary receives 5 of every 100 requests. The other 95 go to the stable version. Compare error rates and p95 latency before expanding the rollout.",
              "aspectRatio": "16 / 9"
            },
            {
              "type": "text",
              "paragraphs": [
                [
                  { "text": "Use a feature flag to switch a feature on for a small group. With a " },
                  { "text": "canary deployment", "href": "https://sre.google/workbook/canarying-releases/" },
                  { "text": ", route a fraction of traffic to the new build and compare it with the stable version over the same period. Decide in advance what would stop the rollout and how much traffic you need to make the comparison meaningful." }
                ]
              ]
            }
          ]
        },
        {
          "type": "group",
          "title": "Plan for Automated Rollbacks",
          "sections": [
            {
              "type": "text",
              "paragraphs": [
                "Keep the last known good artifact available and rehearse restoring it in staging. If a release changes the database schema, check that the previous application version can still read and write the data. Only automate rollback when that path is safe. Otherwise, pause the rollout and use a tested recovery plan."
              ]
            }
          ]
        },
        {
          "type": "group",
          "title": "Monitor the Pipeline and Track DORA Metrics",
          "sections": [
            {
              "type": "text",
              "paragraphs": [
                [
                  { "text": "Track the " },
                  { "text": "five DORA software delivery metrics", "href": "https://dora.dev/guides/dora-metrics/" },
                  { "text": " for one application or service over time. If deployments become more frequent, check how many are unplanned fixes." }
                ]
              ]
            },
            {
              "type": "bullets",
              "items": [
                [
                  { "text": "Change lead time", "strong": true },
                  { "text": " measures the time from commit to production." }
                ],
                [
                  { "text": "Deployment frequency", "strong": true },
                  { "text": " counts how often the service deploys to production." }
                ],
                [
                  { "text": "Failed deployment recovery time", "strong": true },
                  { "text": " measures how long it takes to recover when a deployment needs immediate intervention." }
                ],
                [
                  { "text": "Change fail rate", "strong": true },
                  { "text": " is the share of deployments that need an immediate fix or rollback." }
                ],
                [
                  { "text": "Deployment rework rate", "strong": true },
                  { "text": " is the share of deployments made unexpectedly in response to production incidents." }
                ]
              ]
            },
            {
              "type": "text",
              "paragraphs": [
                [
                  {
                    "text": "Also watch pipeline-specific signals such as build duration, queue time, and flaky test rates. For a practical example of automated checks inside a pipeline, read our post on "
                  },
                  {
                    "text": "building CI/CD quality gates for embedded SDKs",
                    "href": "/resources/blogs/building-cicd-quality-gates-for-embedded-sdks"
                  },
                  {
                    "text": "."
                  }
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "group",
      "title": "CI/CD Pipeline Example for an API Release",
      "id": "ci-cd-pipeline-example",
      "sections": [
        {
          "type": "text",
          "paragraphs": [
            "A mobile app registers a device, loses its connection and retries the request. It sends the same identifier, called an idempotency key, on each attempt. The API should return the original device ID. A second registration is a defect even if both requests return HTTP 200."
          ]
        },
        {
          "type": "steps",
          "items": [
            [
              { "text": "Test the pull request. ", "strong": true },
              { "text": "Send two requests in sequence with the same account and key. Block the merge if the IDs differ or the test did not run." }
            ],
            [
              { "text": "Build the image. ", "strong": true },
              { "text": "Link its digest to the reviewed commit and test report. Reject a report from an earlier commit." }
            ],
            [
              { "text": "Simulate a timeout in staging. ", "strong": true },
              { "text": "Deploy that image. Drop the response after the database write, then retry. Expect exactly one registration." }
            ],
            [
              { "text": "Start a 5% canary. ", "strong": true },
              { "text": "Compare duplicate registrations, error rates and latency with the stable build. Stop the rollout on a confirmed duplicate." }
            ],
            [
              { "text": "Roll back and verify. ", "strong": true },
              { "text": "Route traffic back to the stable build. Check that new duplicates stop and reconcile any records the faulty build created." }
            ]
          ]
        },
        {
          "type": "callout",
          "label": "Example release handoff from Ahmedabad to Austin",
          "text": "Build 842 returned HTTP 200 for every retry, but 2 of 500 retries created duplicate registrations. We restored build 841. The next 500 retries produced no duplicates. Keep 842 on hold while we reconcile the two records."
        },
        {
          "type": "text",
          "paragraphs": [
            "What did the pipeline miss? The staging test retried after the first write finished. In this example, the two failures happened when requests overlapped. Add a test that sends both requests at once, reproduce the failure on build 842, then verify that the fix returns one ID and creates one record."
          ]
        }
      ]
    },
    {
      "type": "group",
      "title": "Common CI/CD Mistakes to Avoid",
      "id": "common-ci-cd-mistakes",
      "sections": [
        {
          "type": "text",
          "paragraphs": [
            "Look for these patterns when reviewing a recent failure."
          ]
        },
        {
          "type": "bullets",
          "items": [
            [
              {
                "text": "Ignoring flaky tests.",
                "strong": true
              },
              {
                "text": " Tests that fail randomly teach developers to re-run and ignore failures. Quarantine and fix them quickly."
              }
            ],
            [
              {
                "text": "Too many manual approvals.",
                "strong": true
              },
              {
                "text": " Every manual gate slows delivery. Replace them with automated quality checks wherever possible."
              }
            ],
            [
              {
                "text": "Poor environment parity.",
                "strong": true
              },
              {
                "text": " If staging does not resemble production, passing tests mean very little."
              }
            ],
            [
              {
                "text": "Treating the pipeline as an afterthought.",
                "strong": true
              },
              {
                "text": " Pipelines are production software. They need version control, reviews, and maintenance."
              }
            ],
            [
              {
                "text": "Weak pipeline security.",
                "strong": true
              },
              {
                "text": " Over-permissioned credentials and unscanned third-party plugins make the pipeline itself an attack target."
              }
            ],
            [
              {
                "text": "No ownership.",
                "strong": true
              },
              {
                "text": " When nobody owns the pipeline, it slowly decays."
              }
            ]
          ]
        }
      ]
    },
    {
      "type": "group",
      "title": "Popular CI/CD Tools Compared",
      "id": "popular-ci-cd-tools",
      "sections": [
        {
          "type": "text",
          "paragraphs": [
            "Start with where your code lives, where your jobs can run and who will maintain the runners."
          ]
        },
        {
          "type": "table",
          "caption": "Popular CI/CD Tools Compared",
          "headers": [
            "Tool",
            "Best for",
            "Strengths",
            "Trade-offs"
          ],
          "rows": [
            [
              "GitHub Actions",
              "Teams already on GitHub",
              "Easy setup, large marketplace of reusable actions",
              "Costs can rise with heavy usage"
            ],
            [
              "GitLab CI/CD",
              "Teams wanting an all-in-one platform",
              "Built-in repo, registry, and security scanning",
              "Steeper learning curve for advanced setups"
            ],
            [
              "Jenkins",
              "Highly customized, self-hosted needs",
              "Huge plugin ecosystem, full control",
              "Needs ongoing maintenance and upkeep"
            ],
            [
              "CircleCI",
              "Fast cloud-based builds",
              "Strong caching and parallelism",
              "Pricing scales with usage"
            ],
            [
              "Argo CD",
              "Kubernetes and GitOps delivery",
              "Declarative, Git-driven deployments",
              "Focused on CD, so it needs a CI tool alongside"
            ]
          ]
        },
        {
          "type": "text",
          "paragraphs": [
            "There is no single best choice. Many mature teams combine tools, for example GitHub Actions for CI and Argo CD for Kubernetes deployments."
          ]
        }
      ]
    },
    {
      "type": "group",
      "title": "When to Choose CI CD Automation Services",
      "id": "when-to-choose-ci-cd-automation-services",
      "sections": [
        {
          "type": "text",
          "paragraphs": [
            [
              {
                "text": "Consider "
              },
              {
                "text": "CI/CD automation services",
                "href": "/services/product-enablement"
              },
              {
                "text": " if any of these problems persist."
              }
            ]
          ]
        },
        {
          "type": "bullets",
          "items": [
            "Releases still depend on manual steps or a single \"deployment expert\"",
            "Build and test times keep growing and nobody has time to optimize them",
            "You are migrating from Jenkins to a modern platform, or moving to the cloud or Kubernetes",
            "Security and compliance requirements are increasing",
            "Your team is shipping product features and cannot spare engineers for pipeline work"
          ]
        },
        {
          "type": "text",
          "paragraphs": [
            "Start with one pipeline. Agree on a measurable goal, such as cutting queue time, and have your engineers run a deployment and recovery drill before they take ownership."
          ]
        }
      ]
    },
    {
      "type": "group",
      "title": "How DevOps and CI CD Engineering Services Help",
      "id": "devops-and-ci-cd-engineering-services",
      "sections": [
        {
          "type": "text",
          "paragraphs": [
            "A pipeline review should identify where a change waits, which failures escape and who can restore service. Those findings determine which engineering work to prioritize."
          ]
        },
        {
          "type": "bullets",
          "items": [
            [
              {
                "text": "Pipeline audit:",
                "strong": true
              },
              {
                "text": " Finding bottlenecks, risks, and quick wins in your current workflow"
              }
            ],
            [
              {
                "text": "Design and setup:",
                "strong": true
              },
              {
                "text": " Building pipelines tailored to your stack, branching strategy, and release cadence"
              }
            ],
            [
              {
                "text": "Migration:",
                "strong": true
              },
              {
                "text": " Moving from legacy tools to modern platforms with minimal disruption"
              }
            ],
            [
              {
                "text": "Infrastructure as code:",
                "strong": true
              },
              {
                "text": " Making environments consistent, versioned, and reproducible"
              }
            ],
            [
              {
                "text": "DevSecOps integration:",
                "strong": true
              },
              {
                "text": " Adding automated security and compliance checks"
              }
            ],
            [
              {
                "text": "Observability and rollback:",
                "strong": true
              },
              {
                "text": " Setting up monitoring, alerts, and automated recovery"
              }
            ],
            [
              {
                "text": "Optimization and training:",
                "strong": true
              },
              {
                "text": " Reducing build times and helping your team own the process"
              }
            ]
          ]
        },
        {
          "type": "text",
          "paragraphs": [
            "Compare the time from commit to deployment and the share of failed changes before and after the work. Rehearse recovery with the engineers who will own the pipeline."
          ]
        },
        {
          "type": "image",
          "src": "/resources/blogs/ci-cd-pipeline-best-practices/rollback-duration-comparison.webp",
          "mobileImage": {
            "src": "/resources/blogs/ci-cd-pipeline-best-practices/rollback-duration-comparison-mobile.webp",
            "aspectRatio": "7 / 5"
          },
          "alt": "A tablet compares rollback times of 30 seconds and 3 hours and shows the steps from alert through recovery checks.",
          "caption": "The two examples show why rollback time matters. A 30-second rollback can limit disruption. A 3-hour rollback can prolong an incident. Verify service health after restoring the previous build.",
          "aspectRatio": "16 / 9"
        }
      ]
    },
    {
      "type": "group",
      "title": "CI/CD Pipeline Checklist",
      "id": "ci-cd-pipeline-checklist",
      "sections": [
        {
          "type": "text",
          "paragraphs": [
            "Open the last release run and check each item against its logs, reports and deployment history. If a required check is missing, pause the next promotion until you can verify it."
          ]
        },
        {
          "type": "bullets",
          "items": [
            "The team integrates small, reviewed changes into the main branch at least daily.",
            "Every commit triggers a build and the required checks run on the latest revision.",
            "Developers can see queue time and time to first feedback against the team’s target.",
            "Every required test suite ran and the report shows failures, skips and test counts.",
            "Infrastructure changes are versioned and reviewed.",
            "The production artifact digest matches the one tested in staging.",
            "Security scans passed or each exception has an owner and an expiry date.",
            "The rollout has a user outcome to monitor and a clear stop condition.",
            "The team tested the rollback path with the current database schema.",
            "The team reviews DORA metrics and investigates changes in delivery performance."
          ],
          "checklist": true
        },
        {
          "type": "text",
          "paragraphs": [
            "Treat a missing test report or mismatched artifact as a release blocker. A slow queue is a separate improvement task. Assign it to an owner and measure the wait again after the fix."
          ]
        }
      ]
    },
    {
      "type": "faq",
      "id": "frequently-asked-questions",
      "title": "Frequently Asked Questions",
      "items": faqs
    },
    {
      "type": "group",
      "title": "Conclusion",
      "id": "conclusion",
      "sections": [
        {
          "type": "text",
          "paragraphs": [
            "Start with the last deployment your team had to roll back. Identify the earliest stage that could have caught the problem and add that check. Then use the next release review to verify that the check ran on the build you shipped.",
            [
              {
                "text": "Ready to ship faster with confidence? ",
                "strong": true
              },
              {
                "text": "Talk to our DevOps experts",
                "href": "/contact-us",
                "strong": true
              },
              {
                "text": " and get a free pipeline assessment.",
                "strong": true
              }
            ]
          ]
        }
      ]
    }
  ]
};
