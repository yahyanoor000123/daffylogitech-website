import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="section-space bg-cream-100">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-4xl bg-navy-950 px-7 py-14 text-white shadow-premium md:px-14 md:py-20">
          <div className="grid-lines absolute inset-0 opacity-70" />
          <div className="absolute -right-16 -top-20 h-80 w-80 rounded-full bg-ocean-500/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="eyebrow border-white/15 bg-white/8 text-ocean-400">
                Your next operating advantage
              </span>
              <h2 className="mt-6 max-w-4xl text-balance text-4xl font-bold tracking-[-0.05em] md:text-6xl">
                Let&apos;s turn complex operations into a premium digital product.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">
                Bring us the business challenge, product vision or logistics workflow.
                We&apos;ll shape the right system around it.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="light">
                Start a project
              </Button>
              <Button
                href="/company"
                variant="ghost"
                className="border border-white/15 !text-white hover:bg-white/10"
              >
                Meet DaffyLogitech
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
