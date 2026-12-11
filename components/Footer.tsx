import { automationAcceleratorsHref, serviceOfferings } from "@/lib/service-catalog";
import { siteConfig } from "@/lib/site-config";
import Image from "next/image";
import Link from "next/link";
import LinkedIn from "@/components/icons/LinkedIn";
import Instagram from "@/components/icons/Instagram";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { name: string; href: string }[];
}) {
  return (
    <nav aria-label={`${title} links`} className="min-w-0">
      <h2 className="mb-3 text-base font-semibold text-primary">
        {title}
      </h2>
      <div className="grid gap-3">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="min-h-7 text-sm leading-snug text-body underline-offset-4 hover:text-primary hover:underline [overflow-wrap:anywhere]"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
const industries = [
  {
    name: "Consumer Electronics",
    href: "/industries/consumer-electronics",
  },
  {
    name: "Healthcare & MedTech",
    href: "/industries/healthcare-medtech",
  },
  {
    name: "eCommerce & Retail",
    href: "/industries/ecommerce-retail",
  },
  {
    name: "Automotive & Infotainment",
    href: "/industries/automotive-infotainment",
  },
  {
    name: "Smart Home, IoT & Matter",
    href: "/industries/smart-home-iot-matter",
  },
  {
    name: "Cloud & SaaS Platforms",
    href: "/industries/cloud-saas-platforms",
  },
];
const services = [...serviceOfferings, { label: "Automation Accelerators", href: automationAcceleratorsHref }].map(({ label, href }) => ({
  name: label,
  href,
}));
const Footer = () => {
  return (
    <footer className="border-t border-primary/10 bg-white px-4 py-10 md:px-8">
      <div className="mx-auto grid w-full min-w-0 max-w-7xl grid-cols-2 gap-6 md:grid-cols-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)_minmax(0,1.1fr)_minmax(0,1.05fr)_minmax(0,0.75fr)] xl:gap-x-8">
        <div className="col-span-2 min-w-0 md:col-span-4 xl:col-span-1">
          <div className="flex items-center gap-3">
            <Image
              src={"/elevro-text-logo.svg"}
              alt="Elevro"
              width={250}
              height={70}
              className="h-auto max-h-9 w-auto max-w-full object-contain"
              priority
            />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-body">
            AI-powered product engineering from concept to scale.
          </p>
        </div>
        <FooterColumn
          title="Company"
          links={[
            { name: "Home", href: "/" },
            { name: "About Us", href: "/about-us" },
            { name: "Careers", href: "/careers" },
            { name: "Contact Us", href: "/contact-us" },
          ]}
        />
        <FooterColumn title="Services" links={services} />
        <FooterColumn title="Industries" links={industries} />
        <FooterColumn
          title="Resources"
          links={[
            { name: "Blogs", href: "/resources/blogs" },
            { name: "Whitepapers", href: "/resources/whitepapers" },
            { name: "Case Studies", href: "/resources/case-studies" },
          ]}
        />
      </div>
      <div className="flex mx-auto mt-8 gap-3 md:flex-row flex-col-reverse border-t border-primary/10 pt-4 justify-between max-w-7xl">
        <span className="  self-start  text-sm text-body">
          © 2026 Elevro. All rights reserved.
        </span>
        <div className="flex items-center self-start gap-3 md:self-end md:justify-end">
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Elevro LinkedIn"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-md transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A66C2]"
          >
            <LinkedIn stroke="#0A66C2" className="size-7" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Elevro Instagram"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-md transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C13584]"
          >
            <Instagram stroke="#C13584" className="size-7" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
