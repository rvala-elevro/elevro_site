import { founderProfile } from "./founder-profile";

// The same profiles back the About page, Person structured data and site search.
export const leaders = [
  {
    id: "founder",
    ...founderProfile,
    focus: "Product strategy & architecture",
    bio: "Rahul works with customers to set reliability and performance targets. He guides architecture, technology selection and integration, then helps teams verify those targets before release.",
    background: "A solutions architect and former Senior Principal Engineer at MosChip, Rahul has built and tested products across embedded systems, IoT, mobile, web and cloud platforms.",
  },
  {
    id: "coo",
    name: "Santosh Vaswani",
    role: "Chief Operating Officer",
    experience: "21+ years",
    linkedin: "https://www.linkedin.com/in/santosh-vaswani-b801911a/",
    focus: "Delivery & customer success",
    bio: "Santosh leads enterprise partnerships and engineering delivery. He reviews milestones and risks with customers and project managers. He also sets Elevro’s AI-enabled automation strategy, tracking its impact on rework, release time and product quality.",
    background: "Santosh spent 17+ years at eInfochips, rising from software engineer to Director of Engineering. He later led quality engineering for embedded and digital products at VOLANSYS.",
  },
] as const;
