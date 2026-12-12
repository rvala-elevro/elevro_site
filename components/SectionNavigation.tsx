"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import type { SectionDestination } from "@/lib/service-catalog";

type PendingSection = { href: string; sectionId: string } | null;
const Pending = createContext<RefObject<PendingSection> | null>(null);

function focusSection(id: string, behavior: ScrollBehavior) {
  const target = document.getElementById(id);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start", behavior });
}

// Keep the destination only for the current client navigation. A direct visit,
// reload or new tab always opens the ordinary, crawlable page URL.
export function SectionNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const pending = useRef<PendingSection>(null);

  useLayoutEffect(() => {
    const destination = pending.current;
    pending.current = null;
    if (destination?.href === pathname) focusSection(destination.sectionId, "instant");
  }, [pathname]);

  return <Pending.Provider value={pending}>{children}</Pending.Provider>;
}

export function SkipToContent() {
  const pathname = usePathname();
  const className = "sr-only z-[60] rounded-md bg-white p-3 font-semibold text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4";
  const nativeLink = <a href="#main-content" className={className}>Skip to content</a>;
  if (pathname !== "/services" && !pathname.startsWith("/services/")) return nativeLink;

  return (
    <>
      <SectionLink sectionId="main-content" className={className}>Skip to content</SectionLink>
      <noscript>{nativeLink}</noscript>
    </>
  );
}

export function SectionLink({ href, sectionId, className, children }: SectionDestination & {
  className: string;
  children: ReactNode;
}) {
  const pendingRef = useContext(Pending);
  if (href === undefined) {
    return (
      <button
        type="button"
        aria-controls={sectionId}
        className={`cursor-pointer text-left [@media(scripting:none)]:hidden ${className}`}
        onClick={() => focusSection(sectionId, "auto")}
      >
        {children}
      </button>
    );
  }

  return (
    <Link
      href={href}
      prefetch={false}
      className={className}
      scroll={!sectionId}
      onNavigate={() => {
        if (pendingRef) pendingRef.current = sectionId ? { href, sectionId } : null;
      }}
    >
      {children}
    </Link>
  );
}
