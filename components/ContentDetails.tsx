import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export default function ContentDetails({ label, children }: { label: string; children: ReactNode }) {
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
