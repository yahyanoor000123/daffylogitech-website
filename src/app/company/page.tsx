import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { FinalCta } from "@/components/home/final-cta";
import { internationalCoverage, platformPrinciples, processSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Meet DaffyLogitech—an international technology company combining software products, logistics expertise, mobile applications and connected fleet solutions."
};

const strengths = [
  "Product-led thinking, not feature-by-feature outsourcing",
  "Software and logistics knowledge in one delivery team",
  "Elegant interfaces backed by practical operational architecture",
  "Long-term partnership from discovery through evolution"
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="The company"
        title={
          <>
            Built at the intersection of
            <span className="text-gradient"> software and movement.</span>
          </>
        }
        description="DaffyLogitech is a product and technology company creating the systems that help businesses sell, operate, coordinate, move and grow across markets."
        secondaryLabel="Explore our work"
        secondaryHref="/projects"
      />

      <section className="section-space bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-4xl bg-navy-950 p-4 shadow-premium">
              <Image
                src="/visuals/company-platform.svg"
                alt="DaffyLogitech product, logistics and hardware ecosystem"
                width={1000}
                height={820}
                className="h-auto w-full rounded-3xl"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">Our perspective</span>
            <h2 className="section-title mt-6 text-balance">
              Complex operations deserve
              <span className="text-gradient"> clear, beautiful systems.</span>
            </h2>
            <p className="body-large mt-6">
              We believe technology should remove operational friction, connect
              people and data, and give every user the confidence to act. That
              principle guides our work across SaaS, logistics, enterprise
              software, commerce, event technology and connected devices.
            </p>
            <div className="mt-8 grid gap-4">
              {strengths.map((strength) => (
                <div key={strength} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-ocean-600" />
                  <p className="font-semibold leading-7 text-slatebrand-700">{strength}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-cream-100/65">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How we think"
            title={
              <>
                Premium is more than appearance.
                <span className="text-gradient"> It is how the system works.</span>
              </>
            }
            description="Our design and engineering principles keep products coherent, dependable and ready to evolve."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {platformPrinciples.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <Reveal key={principle.title} delay={index * 80}>
                  <article className="h-full rounded-3xl border border-navy-950/10 bg-white p-7 shadow-card">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-950 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold tracking-[-0.025em] text-navy-950">
                      {principle.title}
                    </h3>
                    <p className="mt-3 leading-7 text-slatebrand-500">{principle.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-navy-950 text-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="International delivery"
            title={
              <>
                One standard of quality,
                <span className="text-ocean-400"> adapted to each market.</span>
              </>
            }
            description="We support international programs through distributed collaboration, market-aware implementation and dependable product support."
            invert
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {internationalCoverage.map((item, index) => (
              <Reveal key={item.region} delay={index * 70}>
                <article className="h-full rounded-3xl border border-white/10 bg-white/[0.045] p-7">
                  <p className="text-xs font-extrabold uppercase tracking-[0.17em] text-ocean-400">
                    Delivery coverage
                  </p>
                  <h3 className="mt-5 text-2xl font-bold">{item.region}</h3>
                  <p className="mt-4 leading-7 text-white/55">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Engagement model"
            title={
              <>
                From business challenge to
                <span className="text-gradient"> continuously evolving product.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-4 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 80}>
                <article className="relative h-full overflow-hidden rounded-3xl border border-navy-950/10 bg-cream-50 p-7">
                  <span className="absolute right-5 top-3 text-6xl font-bold tracking-[-0.07em] text-navy-950/[0.055]">
                    {step.number}
                  </span>
                  <p className="text-xs font-extrabold uppercase tracking-[0.17em] text-ocean-600">
                    Phase {step.number}
                  </p>
                  <h3 className="mt-8 text-2xl font-bold tracking-[-0.03em] text-navy-950">
                    {step.title}
                  </h3>
                  <p className="mt-4 leading-7 text-slatebrand-500">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
