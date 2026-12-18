import { founderProfile } from "./founder-profile";

// The same profiles back the About page, Person structured data and site search.
export const leaders = [
  {
    id: "founder",
    ...founderProfile,
    focus: "Product strategy & architecture",
    bio: "Rahul leads product architecture across embedded systems, IoT, web, mobile and cloud platforms. He helps you choose technologies and identify integration risks early.",
    background: "He integrates automated tests into CI/CD so your team can see whether each build meets its performance and reliability targets.",
  },
  {
    id: "coo",
    name: "Santosh Vaswani",
    role: "Chief Operating Officer",
    experience: "21+ years",
    linkedin: "https://www.linkedin.com/in/santosh-vaswani-b801911a/",
    focus: "Delivery & customer success",
    bio: "Santosh leads enterprise partnerships and delivery for embedded and digital products. He works with you to set milestones and resolve competing priorities across development, quality engineering and DevOps.",
    background: "He sets Elevro’s AI-enabled automation strategy and tracks its impact on rework, release time and product quality.",
  },
] as const;
