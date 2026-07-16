export const siteConfig = {
  name: "DaffyLogitech",
  title: "DaffyLogitech — Software, Logistics & Connected Fleet Technology",
  description:
    "Premium software products, logistics platforms, mobile applications, enterprise systems, event technology, connected fleet hardware, and commerce integrations.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.daffylogitech.com",
  email: "hello@daffylogitech.com",
  phone: "+1 (000) 000-0000",
  navigation: [
    { label: "Company", href: "/company" },
    { label: "Solutions", href: "/solutions" },
    { label: "Products", href: "/products" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" }
  ]
} as const;
