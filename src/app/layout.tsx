import type { Metadata } from "next";
import Script from "next/script";
import "@/app/globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | DaffyLogitech"
  },
  description: siteConfig.description,
  applicationName: "DaffyLogitech",
  keywords: [
    "software company",
    "logistics technology",
    "transport management system",
    "ERP",
    "CRM",
    "HR software",
    "carrier app",
    "trucker app",
    "dash cam",
    "ELD device",
    "Shopify integration",
    "Stripe integration",
    "event technology",
    "custom software"
  ],
  authors: [{ name: "DaffyLogitech" }],
  creator: "DaffyLogitech",
  publisher: "DaffyLogitech",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: "DaffyLogitech",
    images: [
      {
        url: "/visuals/og-image.svg",
        width: 1200,
        height: 630,
        alt: "DaffyLogitech software and logistics technology"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/visuals/og-image.svg"]
  },
  icons: {
    icon: "/brand/daffy-mark.png",
    apple: "/brand/daffy-mark.png"
  }
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DaffyLogitech",
  url: siteConfig.url,
  logo: `${siteConfig.url}/brand/daffy-logitech-logo.png`,
  description: siteConfig.description,
  email: siteConfig.email
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
