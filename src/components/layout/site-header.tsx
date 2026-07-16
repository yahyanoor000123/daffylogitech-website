"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();


  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy-950/8 bg-cream-50/90 backdrop-blur-xl">
      <div className="container-shell flex min-h-[82px] items-center justify-between gap-5">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {siteConfig.navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "focus-ring rounded-md py-2 text-sm font-semibold text-slatebrand-700 transition hover:text-navy-950",
                  active && "text-ocean-600"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden lg:block">
          <Button href="/contact">Book a strategy call</Button>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/10 bg-white text-navy-950 lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-navy-950/8 bg-cream-50 lg:hidden">
          <nav className="container-shell grid gap-2 py-5" aria-label="Mobile navigation">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3 text-base font-bold text-navy-950 hover:bg-white",
                  pathname === item.href && "bg-white text-ocean-600"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="focus-ring mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-navy-950 bg-navy-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
            >
              Book a strategy call
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
