import { integrationNames } from "@/lib/data";

export function IntegrationBand() {
  const names = [...integrationNames, ...integrationNames];

  return (
    <section className="overflow-hidden border-y border-navy-950/10 bg-cream-100 py-6">
      <div className="marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee items-center">
          {names.map((name, index) => (
            <div key={`${name}-${index}`} className="flex items-center">
              <span className="px-7 text-sm font-extrabold uppercase tracking-[0.16em] text-navy-950/65">
                {name}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-ocean-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
