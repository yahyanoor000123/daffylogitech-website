import type { Metadata } from "next";
import Image from "next/image";
import { Check, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { FinalCta } from "@/components/home/final-cta";
import { serviceMatrix } from "@/lib/data";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore DaffyLogitech solutions across enterprise software, logistics, mobile apps, e-commerce, event technology, integrations and connected fleet hardware."
};

const solutionSections = [
  {
    id: "enterprise",
    eyebrow: "Enterprise software",
    title: "ERP, CRM, HR and operational systems",
    description:
      "Modular platforms that bring customers, workforce, finance, procurement, inventory, service and management reporting into a controlled digital operating model.",
    features: [
      "ERP and operational administration",
      "CRM, sales pipelines and customer service",
      "HRMS, workforce and employee workflows",
      "Finance, procurement and inventory",
      "Executive dashboards and custom reporting",
      "Role-based access and approval automation"
    ],
    visual: "/visuals/enterprise-suite.svg"
  },
  {
    id: "logistics",
    eyebrow: "Logistics technology",
    title: "Transport, carrier and shipment intelligence",
    description:
      "A connected logistics environment for bookings, loads, routes, drivers, carriers, documents, tracking, delivery and settlement.",
    features: [
      "Transport Management System",
      "Carrier onboarding and portals",
      "Dispatch and route operations",
      "Shipment milestones and exception management",
      "Proof of delivery and document workflows",
      "Customer visibility and operational analytics"
    ],
    visual: "/visuals/logistics-suite.svg"
  },
  {
    id: "mobile",
    eyebrow: "Mobile applications",
    title: "Field-ready experiences for people in motion",
    description:
      "Purpose-built applications for drivers, carriers, customers, employees and attendees with clear workflows and reliable performance.",
    features: [
      "Carrier and trucker applications",
      "Driver job and route execution",
      "Offline-aware field workflows",
      "Customer and employee mobile portals",
      "Push notifications and live status",
      "iOS and Android delivery"
    ],
    visual: "/visuals/mobile-ecosystem.svg"
  },
  {
    id: "commerce",
    eyebrow: "Commerce & integration",
    title: "B2B, B2C, Shopify and Stripe ecosystems",
    description:
      "Commerce platforms and integrations connecting storefronts, account pricing, checkout, subscriptions, payments, fulfillment and back-office operations.",
    features: [
      "Shopify storefront and integration services",
      "Stripe payments, billing and subscriptions",
      "Custom B2B account portals",
      "B2C buying experiences",
      "Catalog, pricing and order integration",
      "Marketplace and custom API connectivity"
    ],
    visual: "/visuals/project-commerce.svg"
  },
  {
    id: "events",
    eyebrow: "Event technology",
    title: "Premium event operations and attendee journeys",
    description:
      "Technology for TEDx-style experiences, EventTribe programs and large-scale events—from registration through live operations and analytics.",
    features: [
      "Registration and ticketing",
      "Branded attendee portals",
      "Agenda, speaker and venue management",
      "Production and team coordination",
      "Engagement and communication",
      "Post-event analytics"
    ],
    visual: "/visuals/event-platform.svg"
  },
  {
    id: "hardware",
    eyebrow: "Connected fleet",
    title: "Dash cams, ELD devices and telematics",
    description:
      "Software-connected hardware solutions that bring device health, video events, compliance data and safety workflows into one operational view.",
    features: [
      "Dash cam device integration",
      "ELD connectivity and data",
      "Telematics and location events",
      "Video evidence workflows",
      "Device provisioning and status",
      "Safety, compliance and alerting"
    ],
    visual: "/visuals/hardware-suite.svg"
  }
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={
          <>
            One technology partner for
            <span className="text-gradient"> every layer of the operation.</span>
          </>
        }
        description="DaffyLogitech connects software products, logistics operations, commerce, mobile experiences, event technology and fleet hardware into coherent solutions."
        secondaryLabel="View products"
        secondaryHref="/products"
      />

      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Capability map"
            title={
              <>
                Broad enough for the ecosystem.
                <span className="text-gradient"> Focused enough for the details.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {serviceMatrix.map((service, index) => {
              const Icon = service.icon;
              const targets = [
                "#enterprise",
                "#logistics",
                "#mobile",
                "#commerce",
                "#commerce",
                "#hardware",
                "#enterprise",
                "/company"
              ];
              return (
                <Reveal key={service.title} delay={index * 50}>
                  <Link
                    href={targets[index]}
                    className="card-hover block h-full rounded-3xl border border-navy-950/10 bg-cream-50/70 p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-950 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold tracking-[-0.025em] text-navy-950">
                      {service.title}
                    </h3>
                    <p className="mt-3 leading-7 text-slatebrand-500">{service.text}</p>
                    <ArrowUpRight className="mt-5 h-4 w-4 text-ocean-600" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream-100/65 pb-24 pt-8 md:pb-32">
        <div className="container-shell space-y-8">
          {solutionSections.map((solution, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={solution.id}
                id={solution.id}
                className="scroll-mt-28 grid overflow-hidden rounded-4xl border border-navy-950/10 bg-white shadow-card lg:grid-cols-2"
              >
                <div
                  className={`flex items-center bg-navy-950 p-5 md:p-8 ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={solution.visual}
                    alt={`${solution.title} visual`}
                    width={1000}
                    height={760}
                    className="h-auto w-full rounded-2xl"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ocean-600">
                    {solution.eyebrow}
                  </p>
                  <h2 className="mt-5 text-3xl font-bold tracking-[-0.04em] text-navy-950 md:text-4xl">
                    {solution.title}
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-slatebrand-500">
                    {solution.description}
                  </p>
                  <div className="mt-7 grid gap-3">
                    {solution.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ocean-500/12 text-ocean-600">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-semibold leading-6 text-slatebrand-700">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
