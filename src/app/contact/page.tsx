import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock3 } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with DaffyLogitech about software products, logistics platforms, enterprise systems, mobile apps, event technology or connected fleet hardware."
};

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`
  },
  {
    icon: MapPin,
    label: "Delivery",
    value: "International programs",
    href: null
  },
  {
    icon: Clock3,
    label: "Response",
    value: "Within one business day",
    href: null
  }
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Start a project"
        title={
          <>
            Tell us what needs to
            <span className="text-gradient"> move, connect or transform.</span>
          </>
        }
        description="Share the business challenge, product idea, logistics workflow or integration requirement. We will help shape the right path forward."
        primaryLabel="Email us directly"
        primaryHref={`mailto:${siteConfig.email}`}
      />

      <section className="section-space bg-cream-100/55">
        <div className="container-shell grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">Contact DaffyLogitech</span>
            <h2 className="mt-6 text-3xl font-bold tracking-[-0.04em] text-navy-950 md:text-4xl">
              A focused first conversation.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slatebrand-500">
              We&apos;ll discuss your goals, users, operational context, timing and
              the most practical next step—without forcing the wrong solution.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-center gap-4 rounded-2xl border border-navy-950/10 bg-white p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ocean-600">
                        {item.label}
                      </p>
                      <p className="mt-1 font-bold text-navy-950">{item.value}</p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} className="card-hover rounded-2xl">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>

            <p className="mt-6 text-sm leading-6 text-slatebrand-500">
              Your project information is treated as confidential and used only
              to evaluate and respond to your inquiry.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
