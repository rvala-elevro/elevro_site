"use client";

import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  {
    label: "Home",
    href: "/",
  },

  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Intelligent Quality Engineering",
        href: "/services/intelligent-quality-engineering",
      },
      {
        label: "Product Enablement",
        href: "/services/product-enablement",
      },
      {
        label: "Artificial Intelligence",
        href: "/services/artificial-intelligence",
      },
      {
        label: "Cloud Engineering",
        href: "/services/cloud-engineering",
      },
      {
        label: "Digital Engineering",
        href: "/services/digital-engineering",
      },
    ],
  },

  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "Consumer Electronics",
        href: "/industries/consumer-electronics",
      },
      {
        label: "Healthcare & MedTech",
        href: "/industries/healthcare-medtech",
      },
      {
        label: "eCommerce & Retail",
        href: "/industries/ecommerce-retail",
      },
      {
        label: "Automotive & Infotainment",
        href: "/industries/automotive-infotainment",
      },
      {
        label: "Smart Home, IoT & Matter",
        href: "/industries/smart-home-iot-matter",
      },
      {
        label: "Cloud & SaaS Platforms",
        href: "/industries/cloud-saas-platforms",
      },
    ],
  },

  {
    label: "Resources",
    href: null,
    children: [
      {
        label: "Blogs",
        href: "/resources/blogs",
      },
      {
        label: "Whitepapers",
        href: "/resources/whitepapers",
      },
      {
        label: "Case Studies",
        href: "/resources/case-studies",
      },
    ],
  },

  {
    label: "About Us",
    href: "/about-us",
  },

  {
    label: "Careers",
    href: "/careers",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);

  const [activeMobileMenu, setActiveMobileMenu] = useState<string | null>(
    null,
  );

  const [activeDesktopMenu, setActiveDesktopMenu] = useState<string | null>(
    null,
  );

  const toggleMobileSubmenu = (label: string) => {
    setActiveMobileMenu((current) =>
      current === label ? null : label,
    );
  };

  const toggleDesktopSubmenu = (label: string) => {
    setActiveDesktopMenu((current) =>
      current === label ? null : label,
    );
  };

  const closeAllMenus = () => {
    setIsOpen(false);
    setActiveMobileMenu(null);
    setActiveDesktopMenu(null);
  };

  const isItemActive = (href: string | null) => {
    if (!href) return false;

    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="nav-animate fixed left-0 right-0 top-0 z-50 px-3 py-3 sm:px-4 sm:py-4 md:px-8">
      <nav className="mx-auto flex w-full min-w-0 max-w-7xl items-center justify-between gap-3 rounded-full border border-primary/12 bg-white px-3 py-2.5 shadow-soft backdrop-blur-xl sm:px-4 sm:py-3 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex min-w-0 items-center"
          onClick={closeAllMenus}
        >
          <Image
            src="/elevro-text-logo.svg"
            alt="Elevro"
            width={230}
            height={50}
            className="h-auto max-h-7 w-[125px] max-w-full object-contain sm:h-7 sm:w-auto"
            priority
          />
        </Link>

        {/* -------------------------------------------------------------- */}
        {/* DESKTOP NAVIGATION                                             */}
        {/* -------------------------------------------------------------- */}

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const menuOpen = activeDesktopMenu === item.label;
            const active = isItemActive(item.href);

            /* Normal navigation item */
            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href!}
                  onClick={closeAllMenus}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-primary/[0.1] text-primary"
                      : "text-body hover:bg-primary/[0.1] hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            /* Navigation item + dropdown */
            return (
              <div
                key={item.label}
                className="relative py-2"
                onMouseEnter={() =>
                  setActiveDesktopMenu(item.label)
                }
                onMouseLeave={() =>
                  setActiveDesktopMenu(null)
                }
              >
                <div
                  className={`flex items-center rounded-full transition ${
                    active || menuOpen
                      ? "bg-primary/[0.1]"
                      : "hover:bg-primary/[0.1]"
                  }`}
                >
                  {/* Parent page link */}
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={closeAllMenus}
                      className={`py-2 pl-4 pr-2 text-sm font-medium transition ${
                        active
                          ? "text-primary"
                          : "text-body hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    /* Resources has no parent page */
                    <button
                      type="button"
                      onClick={() =>
                        toggleDesktopSubmenu(item.label)
                      }
                      className="py-2 pl-4 pr-2 text-sm font-medium text-body transition hover:text-primary"
                    >
                      {item.label}
                    </button>
                  )}

                  {/* Independent dropdown button */}
                  <button
                    type="button"
                    aria-label={`Open ${item.label} menu`}
                    aria-expanded={menuOpen}
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleDesktopSubmenu(item.label);
                    }}
                    className="mr-2 grid h-7 w-7 place-items-center rounded-full text-body transition hover:bg-primary/[0.1] hover:text-primary"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        menuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Dropdown */}
                <div
                  className={`absolute left-0 top-full w-80 pt-2 transition-all duration-200 ${
                    menuOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-1 opacity-0"
                  }`}
                >
                  <div className="rounded-3xl border border-primary/10 bg-white p-3 shadow-card backdrop-blur-xl">
                    {/* Parent-page shortcut */}
                    {item.href && (
                      <>
                        <Link
                          href={item.href}
                          onClick={closeAllMenus}
                          className="group mb-2 flex items-center justify-between rounded-2xl bg-primary/[0.055] px-4 py-3.5 text-sm font-medium text-primary transition hover:bg-secondary/[0.14]"
                        >
                          View all {item.label}

                          <ArrowRight className="h-4 w-4 text-secondary transition-transform group-hover:translate-x-1" />
                        </Link>

                        <div className="mb-2 h-px bg-primary/[0.08]" />
                      </>
                    )}

                    {item.children?.map((child) => {
                      const childActive =
                        pathname === child.href;

                      return (
                        <Link
                          href={child.href}
                          key={child.label}
                          onClick={closeAllMenus}
                          className={`block rounded-2xl px-4 py-3 text-sm transition ${
                            childActive
                              ? "bg-secondary/[0.14] text-primary"
                              : "text-body hover:bg-secondary/[0.14] hover:text-primary"
                          }`}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact */}
        <Link
          href="/contact-us"
          className="hidden rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-on-brand shadow-soft transition hover:-translate-y-0.5 hover:bg-primary lg:inline-flex"
        >
          Contact Us
        </Link>

        {/* Mobile trigger */}
        <button
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/[0.1] text-primary lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* -------------------------------------------------------------- */}
      {/* MOBILE MENU                                                    */}
      {/* -------------------------------------------------------------- */}

      {isOpen && (
        <div className="relative mx-auto mt-3 max-w-7xl overflow-hidden rounded-[1.6rem] border border-primary/10 bg-white p-5 shadow-soft backdrop-blur-xl lg:hidden">
          <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-secondary/[0.14] blur-2xl" />

          <div className="relative z-10 flex max-h-[calc(100dvh-150px)] min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain pr-1">
            {navItems.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const submenuOpen =
                activeMobileMenu === item.label;

              const active = isItemActive(item.href);

              /* Normal mobile link */
              if (!hasChildren) {
                return (
                  <div
                    key={item.label}
                    className="border-b border-primary/10 py-1 last:border-0"
                  >
                    <Link
                      href={item.href!}
                      onClick={closeAllMenus}
                      className={`flex w-full items-center py-2.5 text-base font-medium transition ${
                        active
                          ? "text-secondary"
                          : "text-primary"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </div>
                );
              }

              return (
                <div
                  key={item.label}
                  className="border-b border-primary/10 py-1 last:border-0"
                >
                  {/* Main mobile row */}
                  <div className="flex items-center justify-between">
                    {/* Services/Industries = real page */}
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={closeAllMenus}
                        className={`flex-1 py-2.5 text-base font-medium transition ${
                          active
                            ? "text-secondary"
                            : "text-primary"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      /* Resources = dropdown only */
                      <button
                        type="button"
                        onClick={() =>
                          toggleMobileSubmenu(item.label)
                        }
                        className="flex-1 py-2.5 text-left text-base font-medium text-primary"
                      >
                        {item.label}
                      </button>
                    )}

                    {/* Separate dropdown arrow */}
                    <button
                      type="button"
                      aria-label={`Open ${item.label} submenu`}
                      aria-expanded={submenuOpen}
                      onClick={() =>
                        toggleMobileSubmenu(item.label)
                      }
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-primary transition active:bg-primary/[0.1]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          submenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {/* Mobile submenu */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      submenuOpen
                        ? "my-2 grid-rows-[1fr] opacity-100"
                        : "pointer-events-none grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-1 flex flex-col gap-1 border-l border-primary/10 pl-4">
                        {/* View parent */}
                        {item.href && (
                          <Link
                            href={item.href}
                            onClick={closeAllMenus}
                            className="group mb-1 flex items-center justify-between rounded-xl bg-primary/[0.055] px-3 py-2.5 text-sm font-medium text-secondary"
                          >
                            View all {item.label}

                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}

                        {item.children?.map((child) => {
                          const activeChild =
                            pathname === child.href;

                          return (
                            <Link
                              href={child.href}
                              key={child.label}
                              onClick={closeAllMenus}
                              className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                                activeChild
                                  ? "bg-secondary/[0.14] text-primary"
                                  : "text-primary active:bg-primary/[0.1]"
                              }`}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="mt-4 pt-2">
              <Link
                href="/contact-us"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary py-3 text-sm font-semibold text-on-brand shadow-soft"
                onClick={closeAllMenus}
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}