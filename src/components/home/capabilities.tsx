import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { capabilityGroups } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Capabilities() {
  return (
    <section id="capabilities" className="section-space bg-white">
      <div className="container-shell">
        <SectionHeading
          eyebrow="One connected capability"
          title={
            <>
              Digital products for the
              <span className="text-gradient"> real operating world.</span>
            </>
          }
          description="We combine product engineering, enterprise software, logistics expertise, commerce integration and connected hardware into one focused delivery model."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilityGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={index * 70}>
                <article className="card-hover h-full rounded-3xl border border-navy-950/10 bg-cream-50/55 p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-white shadow-card">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-7 text-2xl font-bold tracking-[-0.03em] text-navy-950">
                    {group.title}
                  </h3>
                  <p className="mt-4 leading-7 text-slatebrand-500">
                    {group.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-navy-950/10 bg-white px-3 py-1.5 text-xs font-bold text-slatebrand-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/solutions"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-ocean-600 hover:text-navy-950"
                  >
                    Explore capability <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
