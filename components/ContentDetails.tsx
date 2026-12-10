import { Children, Fragment, isValidElement, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

const proseTags = new Set(["p", "dd", "li", "blockquote"]);
const ignoredTags = new Set(["dt", "h1", "h2", "h3", "h4", "h5", "h6"]);

// Preserve inline formatting and nested links when measuring a prose block.
function plainText(node: ReactNode): string | null {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (node == null || typeof node === "boolean") return "";
  if (Array.isArray(node)) {
    const parts = node.map(plainText);
    return parts.some(part => part === null) ? null : parts.join("");
  }
  if (!isValidElement<{ children?: ReactNode }>(node)) return null;
  if (node.type !== Fragment && typeof node.type !== "string") return null;
  return plainText(node.props.children);
}

function proseBlocks(node: ReactNode): string[] | null {
  const blocks: string[] = [];
  for (const child of Children.toArray(node)) {
    if (typeof child === "string" || typeof child === "number") {
      if (String(child).trim()) blocks.push(String(child));
      continue;
    }
    if (!isValidElement<{ children?: ReactNode; className?: string }>(child)) return null;
    if (child.type !== Fragment && typeof child.type !== "string") return null;
    if (typeof child.type === "string" && ignoredTags.has(child.type)) continue;
    // Technology-tag rows are extra detail, not a short prose overview.
    if (child.props.className?.split(/\s+/).includes("description-tags")) return null;
    if (typeof child.type === "string" && proseTags.has(child.type)) {
      const text = plainText(child.props.children);
      if (text === null) return null;
      if (text.trim()) blocks.push(text);
    } else {
      const nested = proseBlocks(child.props.children);
      if (nested === null) return null;
      blocks.push(...nested);
    }
  }
  return blocks;
}

function sentenceCount(text: string): number {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return 0;
  if (typeof Intl.Segmenter === "function") {
    return Array.from(new Intl.Segmenter("en", { granularity: "sentence" }).segment(normalized))
      .filter(part => part.segment.trim()).length;
  }
  return normalized.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).filter(Boolean).length;
}

export default function ContentDetails({ label, children }: { label: string; children: ReactNode }) {
  const blocks = proseBlocks(children);
  const sentences = blocks?.reduce((total, block) => total + sentenceCount(block), 0);
  if (sentences !== undefined && sentences <= 2) {
    return <div className="content-inline">{children}</div>;
  }
  return (
    <details className="content-disclosure">
      <summary>
        <span>{label}</span>
        <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
      </summary>
      <div className="content-disclosure-body">{children}</div>
    </details>
  );
}
