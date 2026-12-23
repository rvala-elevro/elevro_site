import type { IndustryItem } from "../elevro-data";
import type { serviceLinks } from "../service-catalog";

type Service = (typeof serviceLinks)[keyof typeof serviceLinks];
type Point = [title: string, explanation: string];
type Row = [string, string, string];

export type ServiceGuide = {
  headline: [title: string, accent: string];
  illustration: string;
  alt: string;
  action: string;
  scope: string;
  example: Point;
  problemsTitle: string;
  problems: Point[];
  capabilitiesTitle: string;
  deliverables: Row[];
  comparison?: { title: string; headers: Row; rows: Row[] };
  walkthrough: { title: string; steps: Point[] };
  operations?: { title: string; checks: Point[] };
  industries: Partial<Record<IndustryItem["slug"], string>>;
  engagements: Point[];
  practiceTitle: string;
  practice: { featured: string[] } | { examples: Point[] };
  strengths: Point[];
  faq: { question: string; answer: string }[];
  related: Service[];
  articles: string[];
  contact: Point;
};
