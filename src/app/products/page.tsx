import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { FinalCta } from "@/components/home/final-cta";
import { productCatalog } from "@/lib/data";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Discover DaffyLogitech products for transport, shipments, carriers, enterprise operations, HR, CRM, commerce, events, dash cams and ELD devices."
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product portfolio"
        title={
          <>
            Software and hardware products
            <span className="text-gradient"> built as one ecosystem.</span>
          </>
        }
        description="Our portfolio spans transport, enterprise operations, workforce, commerce, events, mobile applications and connected fleet hardware."
        secondaryLabel="Discuss your requirements"
        secondaryHref="/contact"
      />

      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="The portfolio"
            title={
              <>
                Purpose-built for
                <span className="text-gradient"> demanding operational environments.</span>
              </>
            }
            description="Each product can operate independently or connect into a broader platform using APIs, shared identity, data and workflow automation."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {productCatalog.map((product, index) => {
              const Icon = product.icon;
              return (
                <Reveal key={product.title} delay={(index % 3) * 70}>
                  <article
                    id={product.title.toLowerCase().includes("dash") ? "hardware" : undefined}
                    className="card-hover flex h-full flex-col rounded-3xl border border-navy-950/10 bg-cream-50/65 p-7"
                  >
                    <div className="flex items-start justify-between gap-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-navy-950/25" />
                    </div>
                    <h2 className="mt-7 text-2xl font-bold tracking-[-0.035em] text-navy-950">
                      {product.title}
                    </h2>
                    <p className="mt-4 flex-1 leading-7 text-slatebrand-500">
                      {product.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-navy-950/10 bg-white px-3 py-1.5 text-xs font-bold text-slatebrand-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space overflow-hidden bg-navy-950 text-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div>
            <span className="eyebrow border-white/15 bg-white/8 text-ocean-400">
              Connected hardware
            </span>
            <h2 className="section-title mt-6 !text-white text-balance">
              Fleet devices become more valuable when the
              <span className="text-ocean-400"> software understands the operation.</span>
            </h2>
            <p className="body-large mt-6 !text-white/60">
              Dash cams and ELD devices connect into a premium operational layer
              for device health, driver context, video events, compliance,
              alerts and management reporting.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream-100 px-5 py-3 text-sm font-bold text-navy-950 hover:bg-white"
            >
              Discuss fleet hardware <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <Reveal>
            <div className="rounded-4xl border border-white/10 bg-white/[0.035] p-5">
              <Image
                src="/visuals/hardware-suite.svg"
                alt="Dash cam and ELD connected hardware suite"
                width={1000}
                height={760}
                className="h-auto w-full rounded-3xl"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
