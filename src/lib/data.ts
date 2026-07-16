import {
  Boxes,
  Building2,
  Cable,
  Camera,
  ChartNoAxesCombined,
  CloudCog,
  Code2,
  Container,
  CreditCard,
  DatabaseZap,
  Gauge,
  Globe2,
  IdCard,
  Layers3,
  Network,
  PackageCheck,
  RadioTower,
  Route,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
  UsersRound,
  Workflow
} from "lucide-react";

export const capabilityGroups = [
  {
    icon: CloudCog,
    title: "SaaS & enterprise platforms",
    description:
      "Scalable ERP, CRM, HR, operations, finance, workflow and industry-specific systems designed around real business processes.",
    items: ["SaaS products", "ERP & CRM", "HR systems", "Custom platforms"]
  },
  {
    icon: Route,
    title: "Logistics intelligence",
    description:
      "Transport, carrier, dispatch, shipment, fleet and warehouse technology that gives teams live control over complex operations.",
    items: ["TMS", "Carrier portals", "Trucker apps", "Shipment visibility"]
  },
  {
    icon: Camera,
    title: "Connected fleet hardware",
    description:
      "Dash cams, ELD devices and telematics integrations connected to software that improves visibility, safety and compliance.",
    items: ["Dash cams", "ELD devices", "Telematics", "Fleet data"]
  },
  {
    icon: ShoppingBag,
    title: "Commerce & integration",
    description:
      "B2B and B2C commerce experiences with Shopify, Stripe, marketplace, payment and custom API integrations.",
    items: ["Shopify", "Stripe", "B2B commerce", "B2C experiences"]
  },
  {
    icon: Sparkles,
    title: "Event technology",
    description:
      "Digital platforms for event registration, attendee journeys, production coordination, analytics and branded experiences.",
    items: ["EventTribe", "TEDx-style events", "Ticketing", "Attendee apps"]
  },
  {
    icon: Code2,
    title: "Product engineering",
    description:
      "Full-cycle discovery, UX, architecture, development, cloud delivery and long-term product evolution.",
    items: ["Web applications", "Mobile apps", "APIs", "Cloud systems"]
  }
];

export const productLines = [
  {
    number: "01",
    icon: Truck,
    category: "Logistics operations",
    title: "Transport Management System",
    description:
      "A command center for orders, routes, dispatch, carriers, loads, tracking, documents, settlements and operational reporting.",
    features: ["Dispatch control", "Route planning", "Shipment lifecycle", "Carrier settlement"],
    visual: "/visuals/logistics-suite.svg"
  },
  {
    number: "02",
    icon: Smartphone,
    category: "Mobile ecosystem",
    title: "Carrier & Trucker Applications",
    description:
      "Purpose-built mobile experiences for drivers, carriers and field teams with real-time tasks, proof of delivery and communication.",
    features: ["Driver workflows", "Live status", "POD capture", "Offline readiness"],
    visual: "/visuals/mobile-ecosystem.svg"
  },
  {
    number: "03",
    icon: Layers3,
    category: "Enterprise software",
    title: "ERP, CRM & HR Platforms",
    description:
      "Connected systems for customers, workforce, finance, sales, service, inventory and management intelligence.",
    features: ["Role-based access", "Workflow automation", "Executive dashboards", "Modular architecture"],
    visual: "/visuals/enterprise-suite.svg"
  },
  {
    number: "04",
    icon: RadioTower,
    category: "Connected hardware",
    title: "Dash Cam & ELD Ecosystem",
    description:
      "Hardware-enabled fleet intelligence with device status, video events, compliance data and operational alerts.",
    features: ["Device monitoring", "Video events", "ELD connectivity", "Safety insights"],
    visual: "/visuals/hardware-suite.svg"
  }
];

export const solutionPrograms = [
  {
    title: "Cross-border logistics command center",
    sector: "Logistics",
    summary:
      "A unified operating environment for transport teams, carriers, customers and management—from booking through delivery and settlement.",
    impact: ["One operating view", "Faster coordination", "Trackable workflows"],
    visual: "/visuals/project-logistics.svg"
  },
  {
    title: "B2B commerce operating platform",
    sector: "Commerce",
    summary:
      "A tailored commerce ecosystem connecting product catalogs, account pricing, ordering, payments, fulfillment and customer service.",
    impact: ["Account-based buying", "Integrated payments", "Operational visibility"],
    visual: "/visuals/project-commerce.svg"
  },
  {
    title: "Event operations experience",
    sector: "Event Technology",
    summary:
      "A branded digital journey for registration, attendees, production teams, schedules, engagement and post-event insight.",
    impact: ["Premium attendee UX", "Live coordination", "Actionable analytics"],
    visual: "/visuals/project-events.svg"
  }
];

export const internationalCoverage = [
  {
    region: "Americas",
    description: "Product delivery, platform modernization and logistics technology programs."
  },
  {
    region: "Europe",
    description: "Compliance-aware digital systems and integration-led product engineering."
  },
  {
    region: "GCC & Middle East",
    description: "Enterprise software, logistics operations and connected fleet transformation."
  },
  {
    region: "South Asia",
    description: "Product engineering, implementation, support and operational excellence."
  }
];

export const serviceMatrix = [
  {
    icon: Building2,
    title: "Enterprise Systems",
    text: "ERP, CRM, HRMS, finance, procurement, inventory and management dashboards."
  },
  {
    icon: Container,
    title: "Logistics & Shipments",
    text: "TMS, carrier management, dispatch, shipment visibility and transport operations."
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    text: "Driver, carrier, customer, workforce and event mobile experiences."
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    text: "Shopify builds, custom storefronts, B2B portals and B2C commerce systems."
  },
  {
    icon: Cable,
    title: "Integrations",
    text: "Stripe, Shopify, payment, telematics, ERP, marketplace and custom APIs."
  },
  {
    icon: Camera,
    title: "Fleet Hardware",
    text: "Dash cams, ELD devices and connected operational hardware."
  },
  {
    icon: Workflow,
    title: "Automation",
    text: "Business workflows, alerts, approvals, orchestration and intelligent reporting."
  },
  {
    icon: Globe2,
    title: "International Delivery",
    text: "Distributed product delivery with market-aware implementation and support."
  }
];

export const platformPrinciples = [
  {
    icon: Network,
    title: "Connected by design",
    text: "Products, integrations, data and teams work together as one operational ecosystem."
  },
  {
    icon: Gauge,
    title: "Built for performance",
    text: "Fast interfaces, scalable services and deliberate architecture support growth."
  },
  {
    icon: IdCard,
    title: "Secure and governed",
    text: "Role-based access, auditability, controlled workflows and security-minded delivery."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Measured by outcomes",
    text: "Every interface and workflow is designed to reduce friction and improve decisions."
  }
];

export const productCatalog = [
  {
    icon: Truck,
    title: "Transport Management System",
    description: "End-to-end transport planning, dispatch, tracking and settlement.",
    tags: ["TMS", "Dispatch", "Carriers"]
  },
  {
    icon: PackageCheck,
    title: "Shipment Visibility Platform",
    description: "Milestones, documents, exceptions, customer communication and analytics.",
    tags: ["Tracking", "POD", "Exceptions"]
  },
  {
    icon: Smartphone,
    title: "Carrier & Driver Apps",
    description: "Mobile job execution, messaging, check-ins and proof of delivery.",
    tags: ["iOS", "Android", "Offline"]
  },
  {
    icon: Building2,
    title: "Enterprise ERP",
    description: "Modular operations, finance, procurement, inventory and administration.",
    tags: ["ERP", "Operations", "Finance"]
  },
  {
    icon: UsersRound,
    title: "HR & Workforce Suite",
    description: "Employee lifecycle, attendance, leave, payroll-connected workflows and analytics.",
    tags: ["HRMS", "Workforce", "People"]
  },
  {
    icon: DatabaseZap,
    title: "CRM & Sales Platform",
    description: "Leads, accounts, pipelines, activities, service and revenue intelligence.",
    tags: ["CRM", "Sales", "Service"]
  },
  {
    icon: ShoppingBag,
    title: "Commerce Platform",
    description: "B2B and B2C buying journeys, catalogs, pricing, payments and fulfillment.",
    tags: ["B2B", "B2C", "Shopify"]
  },
  {
    icon: CreditCard,
    title: "Payment & Stripe Integration",
    description: "Checkout, subscriptions, invoicing, payouts and financial workflows.",
    tags: ["Stripe", "Billing", "Payments"]
  },
  {
    icon: Sparkles,
    title: "EventTribe",
    description: "Registration, attendee experiences, event operations and engagement.",
    tags: ["Events", "Ticketing", "Analytics"]
  },
  {
    icon: Camera,
    title: "Dash Cam Platform",
    description: "Connected camera status, events, evidence and fleet safety workflows.",
    tags: ["Video", "Safety", "Fleet"]
  },
  {
    icon: RadioTower,
    title: "ELD Device Ecosystem",
    description: "Electronic logging, device connectivity and compliance-aware operations.",
    tags: ["ELD", "Telematics", "Compliance"]
  },
  {
    icon: Boxes,
    title: "Custom Software Products",
    description: "Purpose-built products shaped around unique markets and business models.",
    tags: ["Custom", "SaaS", "Cloud"]
  }
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    text: "We align business goals, users, market context, integrations and operational realities."
  },
  {
    number: "02",
    title: "Architect",
    text: "We define the experience, platform boundaries, data model, delivery plan and governance."
  },
  {
    number: "03",
    title: "Build",
    text: "Cross-functional teams deliver in clear increments with quality, security and visibility."
  },
  {
    number: "04",
    title: "Evolve",
    text: "We launch, support, measure and continuously improve the product as the business grows."
  }
];

export const integrationNames = [
  "Stripe",
  "Shopify",
  "REST APIs",
  "Webhooks",
  "Telematics",
  "Cloud Platforms",
  "Payment Gateways",
  "Marketplaces",
  "ERP Connectors",
  "Identity Providers"
];
