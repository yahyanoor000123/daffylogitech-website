import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { FinalCta } from "@/components/home/final-cta";
import { solutionPrograms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore representative DaffyLogitech solution programs across logistics, commerce, enterprise software and event technology."
};

const additionalPrograms = [
  {
    title: "Carrier and driver mobile ecosystem",
    sector: "Mobile Logistics",
    summary:
      "A field-ready mobile workflow for jobs, routes, status updates, documents, proof of delivery and communication.",
    impact: ["Faster job execution", "Reliable field data", "Clear driver experience"],
    visual: "/visuals/mobile-ecosystem.svg"
  },
  {
    title: "Enterprise people and operations suite",
    sector: "Enterprise",
    summary:
      "A connected system for employee administration, approvals, HR workflows, service operations and management reporting.",
    impact: ["Controlled workflows", "Unified records", "Decision-ready dashboards"],
    visual: "/visuals/enterprise-suite.svg"
  },
  {
    title: "Connected fleet safety platform",
    sector: "Fleet Technology",
    summary:
      "A software layer connecting dash cams, ELD devices, telematics events and operational safety workflows.",
    impact: ["Device visibility", "Event context", "Actionable safety insights"],
    visual: "/visuals/hardware-suite.svg"
  }
];

const programs = [...solutionPrograms, ...additionalPrograms];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title={
          <>
            Products shaped around
            <span className="text-gradient"> how the business actually operates.</span>
          </>
        }
        description="Representative solution programs demonstrate our approach across logistics, mobile, commerce, enterprise software, events and connected hardware."
        secondaryLabel="Explore solutions"
        secondaryHref="/solutions"
      />

      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Solution programs"
            title={
              <>
                A premium interface is the surface.
                <span className="text-gradient"> Operational clarity is the outcome.</span>
              </>
            }
            description="Every engagement connects business goals, user experience, workflow, data, integration and long-term product evolution."
          />

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {programs.map((program, index) => (
              <Reveal key={program.title} delay={(index % 2) * 80}>
                <article className="group h-full overflow-hidden rounded-4xl border border-navy-950/10 bg-cream-50 shadow-card">
                  <div className="overflow-hidden bg-navy-950 p-4">
                    <Image
                      src={program.visual}
                      alt={`${program.title} product showcase`}
                      width={1000}
                      height={720}
                      className="h-auto w-full rounded-3xl transition duration-500 group-hover:scale-[1.018]"
                    />
                  </div>
                  <div className="p-8 md:p-10">
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ocean-600">
                      {program.sector}
                    </p>
                    <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-navy-950">
                      {program.title}
                    </h2>
                    <p className="mt-5 text-lg leading-8 text-slatebrand-500">
                      {program.summary}
                    </p>
                    <div className="mt-7 grid gap-3">
                      {program.impact.map((impact) => (
                        <div key={impact} className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-ocean-600" />
                          <span className="font-semibold text-slatebrand-700">{impact}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-cream-100/65">
        <div className="container-shell">
          <div className="rounded-4xl border border-navy-950/10 bg-white p-8 shadow-card md:p-14">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
              <div>
                <span className="eyebrow">Case study readiness</span>
                <h2 className="mt-6 text-3xl font-bold tracking-[-0.04em] text-navy-950 md:text-4xl">
                  Make each project credible, specific and measurable.
                </h2>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {[
                  ["Challenge", "Explain the operational problem, market context and users."],
                  ["Solution", "Show the product, workflows, integrations and architecture."],
                  ["Outcome", "Add verified metrics, adoption and business impact."]
                ].map(([title, text]) => (
                  <article key={title} className="rounded-2xl bg-cream-50 p-5">
                    <h3 className="font-bold text-navy-950">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slatebrand-500">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
