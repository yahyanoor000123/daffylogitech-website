import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { siteConfig } from "@/lib/site";

const solutionLinks = [
  ["Enterprise software", "/solutions#enterprise"],
  ["Logistics technology", "/solutions#logistics"],
  ["Mobile applications", "/solutions#mobile"],
  ["Event technology", "/solutions#events"],
  ["Connected hardware", "/products#hardware"],
  ["Commerce integrations", "/solutions#commerce"]
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-navy-950 text-white">
      <div className="grid-lines border-b border-white/10">
        <div className="container-shell py-16 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <div>
              <span className="eyebrow border-white/15 bg-white/8 text-ocean-400">
                Build what moves business
              </span>
              <h2 className="mt-6 max-w-4xl text-balance text-4xl font-bold tracking-[-0.045em] md:text-6xl">
                One partner for software, logistics and connected operations.
              </h2>
            </div>
            <div className="lg:text-right">
              <Link
                href="/contact"
                className="focus-ring group inline-flex items-center gap-3 rounded-full bg-cream-100 px-6 py-4 font-bold text-navy-950 transition hover:bg-white"
              >
                Start a project
                <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container-shell py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.15fr_.75fr_.75fr_1fr]">
          <div>
            <Logo light className="w-[230px]" />
            <p className="mt-6 max-w-sm leading-7 text-white/60">
              Premium digital products, logistics platforms, mobile applications,
              enterprise systems and connected fleet technology.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-ocean-400">
              Company
            </p>
            <div className="mt-5 grid gap-3 text-sm text-white/65">
              {siteConfig.navigation.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-ocean-400">
              Solutions
            </p>
            <div className="mt-5 grid gap-3 text-sm text-white/65">
              {solutionLinks.map(([label, href]) => (
                <Link key={href} href={href} className="hover:text-white">
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-ocean-400">
              Connect
            </p>
            <div className="mt-5 grid gap-4 text-sm text-white/65">
              <a href={`mailto:${siteConfig.email}`} className="flex gap-3 hover:text-white">
                <Mail className="mt-0.5 h-4 w-4 text-ocean-400" />
                {siteConfig.email}
              </a>
              <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="flex gap-3 hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 text-ocean-400" />
                {siteConfig.phone}
              </a>
              <span className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-ocean-400" />
                International delivery
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} DaffyLogitech. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
