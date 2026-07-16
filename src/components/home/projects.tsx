import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutionPrograms } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Projects() {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected solution programs"
            title={
              <>
                Experiences designed around
                <span className="text-gradient"> measurable operations.</span>
              </>
            }
            description="Representative programs across logistics, enterprise commerce and event technology show how strategy, design and engineering come together."
          />
          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-navy-950 hover:text-ocean-600"
          >
            View all projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {solutionPrograms.map((project, index) => (
            <Reveal key={project.title} delay={index * 80}>
              <article className="card-hover group h-full overflow-hidden rounded-3xl border border-navy-950/10 bg-cream-50">
                <div className="overflow-hidden bg-navy-950 p-3">
                  <Image
                    src={project.visual}
                    alt={`${project.title} showcase`}
                    width={900}
                    height={680}
                    className="h-auto w-full rounded-2xl transition duration-500 group-hover:scale-[1.025]"
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-ocean-600">
                    {project.sector}
                  </p>
                  <h3 className="mt-4 text-2xl font-bold tracking-[-0.035em] text-navy-950">
                    {project.title}
                  </h3>
                  <p className="mt-4 leading-7 text-slatebrand-500">
                    {project.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.impact.map((impact) => (
                      <span
                        key={impact}
                        className="rounded-full border border-navy-950/10 bg-white px-3 py-1.5 text-xs font-bold text-slatebrand-700"
                      >
                        {impact}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
