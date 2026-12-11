"use client";

import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { automationAcceleratorsHref, serviceOfferings } from "@/lib/service-catalog";

type NavigationLink = { label: string; href: string };
type NavigationItem = { id: string; label: string; href?: string; children?: readonly NavigationLink[] };

const navigation: NavigationItem[] = [
  { id: "home", label: "Home", href: "/" },
  {
    id: "services",
    label: "Services",
    href: "/services",
    children: [...serviceOfferings, { label: "Automation Accelerators", href: automationAcceleratorsHref }],
  },
  {
    id: "industries",
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Consumer Electronics", href: "/industries/consumer-electronics" },
      { label: "Healthcare & MedTech", href: "/industries/healthcare-medtech" },
      { label: "eCommerce & Retail", href: "/industries/ecommerce-retail" },
      { label: "Automotive & Infotainment", href: "/industries/automotive-infotainment" },
      { label: "Smart Home, IoT & Matter", href: "/industries/smart-home-iot-matter" },
      { label: "Cloud & SaaS Platforms", href: "/industries/cloud-saas-platforms" },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    children: [
      { label: "Blogs", href: "/resources/blogs" },
      { label: "Whitepapers", href: "/resources/whitepapers" },
      { label: "Case Studies", href: "/resources/case-studies" },
    ],
  },
  { id: "about", label: "About Us", href: "/about-us" },
  { id: "careers", label: "Careers", href: "/careers" },
];

function includesPath(pathname: string, href?: string) {
  return Boolean(href && (pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))));
}

function ChildLinks({ item, pathname, close }: { item: NavigationItem; pathname: string; close: () => void }) {
  return (
    <ul role="list" className="grid gap-1">
      {item.href && (
        <li>
          <Link href={item.href} onClick={close} className="flex min-h-11 items-center justify-between gap-3 rounded-xl bg-surface px-3 py-2 font-semibold text-secondary hover:bg-soft">
            All {item.label.toLowerCase()} <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
          </Link>
        </li>
      )}
      {item.children?.map(({ label, href }) => (
        <li key={href}>
          <Link
            href={href}
            prefetch={false}
            onClick={close}
            aria-current={pathname === href ? "page" : undefined}
            className="flex min-h-11 items-center rounded-xl px-3 py-2 leading-snug text-primary hover:bg-surface aria-[current=page]:bg-soft"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [desktopPinned, setDesktopPinned] = useState<string | null>(null);
  const [desktopHover, setDesktopHover] = useState<string | null>(null);
  const desktopGroup = desktopPinned ?? desktopHover;

  function closeMenus() {
    setMobileOpen(false);
    setMobileGroup(null);
    setDesktopPinned(null);
    setDesktopHover(null);
  }

  function toggleDesktop(id: string) {
    setDesktopPinned((current) => current === id ? null : id);
    setDesktopHover(null);
  }

  function handleEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape" || (!mobileOpen && !desktopGroup)) return;
    document.getElementById(mobileOpen ? "mobile-menu-toggle" : `desktop-${desktopGroup}-toggle`)?.focus();
    closeMenus();
    event.preventDefault();
  }

  useEffect(() => {
    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMobileOpen(false);
        setMobileGroup(null);
        setDesktopPinned(null);
        setDesktopHover(null);
      }
    }
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, []);

  return (
    <header
      ref={headerRef}
      onKeyDown={handleEscape}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      className="nav-animate fixed inset-x-0 top-0 z-50 px-3 py-3 sm:px-4 sm:py-4 md:px-8"
    >
      <nav aria-label="Main navigation" className="mx-auto flex w-full min-w-0 max-w-7xl items-center justify-between gap-2 rounded-full border border-primary/12 bg-white px-3 py-2 shadow-sm sm:gap-3 sm:px-5">
        <Link href="/" onClick={closeMenus} className="flex min-w-0 items-center rounded-sm">
          <Image src="/elevro-text-logo.svg" alt="Elevro" width={230} height={50} className="h-auto max-h-7 w-28 max-w-full object-contain sm:h-7 sm:w-auto" priority />
        </Link>

        <ul role="list" className="hidden items-center min-[1180px]:flex">
          {navigation.map((item) => {
            const { id, label, href, children } = item;
            const expanded = desktopGroup === id;
            const active = includesPath(pathname, href) || children?.some((child) => includesPath(pathname, child.href));
            const itemStyle = active || expanded ? "bg-surface text-primary" : "text-body hover:bg-surface";

            return (
              <li
                key={id}
                className="relative"
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setDesktopHover(children ? id : null);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setDesktopHover(null);
                }}
              >
                <div className={`flex items-center rounded-full ${itemStyle}`}>
                  {href && (
                    <Link href={href} onClick={closeMenus} aria-current={pathname === href ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full pl-3 text-sm font-medium whitespace-nowrap ${children ? "pr-1" : "pr-3"}`}>
                      {label}
                    </Link>
                  )}
                  {children && (
                    <button
                      id={`desktop-${id}-toggle`}
                      type="button"
                      aria-label={href ? `Open ${label} menu` : undefined}
                      aria-expanded={expanded}
                      aria-controls={`desktop-${id}-menu`}
                      onClick={() => toggleDesktop(id)}
                      className={`inline-flex min-h-11 items-center justify-center rounded-full text-sm font-medium ${href ? "w-9" : "gap-1.5 px-3"}`}
                    >
                      {!href && label}
                      <ChevronDown size={16} className={expanded ? "rotate-180" : ""} aria-hidden="true" />
                    </button>
                  )}
                </div>
                {children && (
                  <div id={`desktop-${id}-menu`} hidden={!expanded} className="absolute left-0 top-full w-80 pt-2">
                    <div className="max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-2xl border border-primary/10 bg-white p-2 shadow-card">
                      <ChildLinks item={item} pathname={pathname} close={closeMenus} />
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link href="/search" prefetch={false} onClick={closeMenus} aria-current={pathname === "/search" ? "page" : undefined} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-primary hover:bg-surface sm:px-3">
            <Search size={19} aria-hidden="true" /> Search
          </Link>
          <Link href="/contact-us" onClick={closeMenus} className="hidden min-h-11 items-center rounded-full bg-secondary px-4 text-sm font-semibold whitespace-nowrap text-on-brand hover:bg-primary min-[1180px]:inline-flex">
            Contact Us
          </Link>
          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => {
              if (mobileOpen) closeMenus();
              else {
                setDesktopPinned(null);
                setDesktopHover(null);
                setMobileOpen(true);
              }
            }}
            className="grid size-11 place-items-center rounded-full bg-surface text-primary hover:bg-soft min-[1180px]:hidden"
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!mobileOpen} className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-primary/10 bg-white p-3 shadow-card min-[1180px]:hidden">
        <ul role="list" className="divide-y divide-primary/10">
          {navigation.map((item) => {
            const { id, label, href, children } = item;
            const expanded = mobileGroup === id;
            return (
              <li key={id}>
                <div className="flex items-center justify-between">
                  {href && (
                    <Link href={href} onClick={closeMenus} aria-current={pathname === href ? "page" : undefined} className="flex min-h-12 flex-1 items-center px-3 text-base font-medium text-primary aria-[current=page]:text-secondary">
                      {label}
                    </Link>
                  )}
                  {children && (
                    <button
                      type="button"
                      aria-label={href ? `Open ${label} submenu` : undefined}
                      aria-expanded={expanded}
                      aria-controls={`mobile-${id}-submenu`}
                      onClick={() => setMobileGroup(expanded ? null : id)}
                      className={`flex min-h-12 items-center px-3 text-base font-medium text-primary ${href ? "min-w-12 justify-center" : "flex-1 justify-between"}`}
                    >
                      {!href && label}
                      <ChevronDown size={18} className={expanded ? "rotate-180" : ""} aria-hidden="true" />
                    </button>
                  )}
                </div>
                {children && (
                  <div id={`mobile-${id}-submenu`} hidden={!expanded} className="mb-2 ml-3 border-l border-primary/15 pl-3">
                    <ChildLinks item={item} pathname={pathname} close={closeMenus} />
                  </div>
                )}
              </li>
            );
          })}
          <li><Link href="/contact-us" onClick={closeMenus} className="flex min-h-12 items-center px-3 text-base font-semibold text-secondary">Contact Us</Link></li>
        </ul>
      </nav>
    </header>
  );
}
