import { Button } from "@/components/ui/button";

export function PageHero({
  eyebrow,
  title,
  description,
  primaryLabel = "Start a conversation",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-navy-950/10 bg-cream-50 pt-28 md:pt-36">
      <div className="light-grid-lines absolute inset-0 opacity-60" />
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-ocean-400/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-navy-800/8 blur-3xl" />
      <div className="container-shell relative py-20 md:py-28">
        <span className="eyebrow">{eyebrow}</span>
        <div className="mt-7 grid gap-9 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <h1 className="page-title max-w-5xl text-balance">{title}</h1>
          <div>
            <p className="body-large max-w-xl">{description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={primaryHref}>{primaryLabel}</Button>
              {secondaryLabel && secondaryHref ? (
                <Button href={secondaryHref} variant="secondary">
                  {secondaryLabel}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
