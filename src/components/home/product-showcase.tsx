import Image from "next/image";
import { Check } from "lucide-react";
import { productLines } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function ProductShowcase() {
  return (
    <section className="section-space overflow-hidden bg-cream-100/65">
      <div className="container-shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Product portfolio"
            title={
              <>
                Platforms that look premium
                <span className="text-gradient"> and perform under pressure.</span>
              </>
            }
            description="From executive dashboards to driver mobile workflows and connected devices, each solution is designed as a coherent product—not a collection of disconnected features."
          />
          <Button href="/products" variant="secondary" className="w-fit shrink-0">
            Explore all products
          </Button>
        </div>

        <div className="mt-16 space-y-8">
          {productLines.map((product, index) => {
            const Icon = product.icon;
            const reversed = index % 2 === 1;
            return (
              <Reveal key={product.title}>
                <article className="grid overflow-hidden rounded-4xl border border-navy-950/10 bg-white shadow-card lg:grid-cols-2">
                  <div
                    className={`flex items-center justify-center bg-navy-950 p-5 md:p-8 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={product.visual}
                      alt={`${product.title} interface showcase`}
                      width={1000}
                      height={760}
                      className="h-auto w-full rounded-2xl"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
                    <div className="flex items-center justify-between gap-5">
                      <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-ocean-600">
                        {product.category}
                      </span>
                      <span className="text-4xl font-bold tracking-[-0.05em] text-navy-950/10">
                        {product.number}
                      </span>
                    </div>
                    <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-cream-100 text-navy-950">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 text-3xl font-bold tracking-[-0.04em] text-navy-950 md:text-4xl">
                      {product.title}
                    </h3>
                    <p className="mt-5 text-lg leading-8 text-slatebrand-500">
                      {product.description}
                    </p>
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {product.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2.5 text-sm font-bold text-slatebrand-700"
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ocean-500/12 text-ocean-600">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
