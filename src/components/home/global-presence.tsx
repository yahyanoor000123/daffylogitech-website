import Image from "next/image";
import { Globe2 } from "lucide-react";
import { internationalCoverage } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function GlobalPresence() {
  return (
    <section className="section-space relative overflow-hidden bg-navy-950 text-white">
      <div className="grid-lines absolute inset-0 opacity-70" />
      <div className="absolute left-1/3 top-0 h-96 w-96 rounded-full bg-ocean-500/10 blur-3xl" />

      <div className="container-shell relative">
        <SectionHeading
          eyebrow="International presence"
          title={
            <>
              Built to deliver across
              <span className="text-ocean-400"> markets, teams and time zones.</span>
            </>
          }
          description="Our delivery model combines product strategy, engineering, implementation and long-term support for organizations operating locally and internationally."
          invert
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-white/[0.035] p-4">
              <Image
                src="/visuals/global-network.svg"
                alt="International technology delivery network"
                width={1100}
                height={760}
                className="h-auto w-full"
              />
              <div className="absolute bottom-7 left-7 rounded-2xl border border-white/10 bg-navy-950/80 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-ocean-400">
                  <Globe2 className="h-4 w-4" />
                  Global delivery
                </div>
                <p className="mt-1 text-sm font-bold text-white">
                  Market-aware. Product-led. Always connected.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {internationalCoverage.map((item, index) => (
              <Reveal key={item.region} delay={index * 80}>
                <article className="h-full rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm">
                  <span className="text-xs font-extrabold uppercase tracking-[0.17em] text-ocean-400">
                    Coverage
                  </span>
                  <h3 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-white">
                    {item.region}
                  </h3>
                  <p className="mt-3 leading-7 text-white/55">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
