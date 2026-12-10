import { siteConfig } from "@/lib/site-config";
import Image from "next/image";
import Link from "next/link";
import LinkedIn from "./icons/LinkedIn";
import Instagram from "./icons/Instagram";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { name: string; href: string }[];
}) {
  return (
    <div className="min-w-0">
      <h4 className="mb-4 text-sm font-medium uppercase tracking-[0.14em] text-body [overflow-wrap:anywhere] lg:text-base lg:tracking-[0.2em]">
        {title}
      </h4>
      <div className="grid gap-3">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-sm text-body transition hover:text-primary [overflow-wrap:anywhere]"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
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
const services = [
  {
    name: "Intelligent Quality Engineering",
    href: "/services/intelligent-quality-engineering",
  },
  {
    name: "Product Enablement",
    href: "/services/product-enablement",
  },
  {
    name: "Artificial Intelligence",
    href: "/services/artificial-intelligence",
  },
  {
    name: "Cloud Engineering",
    href: "/services/cloud-engineering",
  },
  {
    name: "Digital Engineering",
    href: "/services/digital-engineering",
  },
];
const Footer = () => {
  return (
    <footer className="border-t border-primary/10 bg-white px-4 py-10 md:px-8">
      <div className="mx-auto grid w-full min-w-0 max-w-7xl grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 lg:gap-10 lg:grid-cols-[minmax(0,1.2fr)_repeat(4,minmax(0,0.8fr))]">
        <div className="col-span-2 min-w-0 md:col-span-4 lg:col-span-1">
          <div className="flex items-center gap-3">
            <Image
              src={"/elevro-text-logo.svg"}
              alt="elevro-icon"
              width={250}
              height={70}
              className="h-auto max-h-9 w-auto max-w-full object-contain"
              priority
            />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-body">
            AI-powered, end-to-end product engineering across embedded, IoT, mobile, web and cloud—from concept to production.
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
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A66C2]"
            style={{ backgroundColor: "#0A66C2" }}
          >
            <LinkedIn className="h-6 w-6" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Elevro Instagram"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C13584]"
            style={{ background: "radial-gradient(circle at 25% 110%, #FEDA75 0%, #FA7E1E 24%, #D62976 48%, #962FBF 72%, #4F5BD5 100%)" }}
          >
            <Instagram className="h-6 w-6" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
