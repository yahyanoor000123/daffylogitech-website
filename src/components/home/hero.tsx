import Image from "next/image";
import { ArrowDown, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const signals = [
  "SaaS & enterprise systems",
  "Logistics technology",
  "Connected fleet hardware"
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-50 pt-28 md:pt-36">
      <div className="light-grid-lines absolute inset-0 opacity-70" />
      <div className="absolute -left-28 top-20 h-[30rem] w-[30rem] rounded-full bg-ocean-400/10 blur-3xl" />
      <div className="absolute -right-20 top-12 h-[34rem] w-[34rem] rounded-full bg-navy-800/8 blur-3xl" />

      <div className="container-shell relative grid min-h-[calc(100vh-2rem)] items-center gap-12 py-16 lg:grid-cols-[1.03fr_.97fr] lg:py-20">
        <div className="max-w-3xl">
          <span className="eyebrow">Software × Logistics × Connected Hardware</span>
          <h1 className="display-title mt-7 text-balance">
            Technology that moves
            <span className="text-gradient"> business forward.</span>
          </h1>
          <p className="body-large mt-7 max-w-2xl">
            DaffyLogitech creates premium software products, logistics platforms,
            mobile applications, enterprise systems and connected fleet solutions
            for ambitious organizations operating across markets.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/solutions">Explore our solutions</Button>
            <Button href="/projects" variant="secondary">
              View selected work
            </Button>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {signals.map((signal) => (
              <div
                key={signal}
                className="flex items-start gap-2.5 text-sm font-semibold text-slatebrand-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ocean-600" />
                <span>{signal}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[660px] lg:mx-0 lg:max-w-none">
          <div className="absolute -inset-8 rounded-full bg-ocean-400/10 blur-3xl" />
          <div className="premium-panel relative overflow-hidden rounded-[2rem] border-white/70 p-2 shadow-premium">
            <Image
              src="/visuals/hero-platform.svg"
              alt="DaffyLogitech unified software and logistics platform"
              width={1200}
              height={940}
              priority
              className="h-auto w-full rounded-[1.55rem]"
            />
          </div>
          <div className="absolute -bottom-7 -left-4 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-card backdrop-blur-md md:left-[-2.5rem]">
            <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-ocean-600">
              Unified delivery
            </p>
            <p className="mt-1 text-sm font-bold text-navy-950">
              Strategy. Product. Operations.
            </p>
          </div>
        </div>

        <a
          href="#capabilities"
          aria-label="Scroll to capabilities"
          className="focus-ring absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-slatebrand-500 xl:flex"
        >
          Discover
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
