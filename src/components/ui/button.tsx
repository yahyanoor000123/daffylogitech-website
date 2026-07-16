import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "ghost";
  className?: string;
  showArrow?: boolean;
};

const variants = {
  primary:
    "bg-navy-950 text-white border-navy-950 hover:bg-navy-800 hover:border-navy-800",
  secondary:
    "bg-white text-navy-950 border-navy-950/15 hover:border-ocean-500/50 hover:bg-cream-50",
  light:
    "bg-cream-100 text-navy-950 border-cream-100 hover:bg-white hover:border-white",
  ghost:
    "bg-transparent text-navy-950 border-transparent hover:bg-navy-950/5"
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  showArrow = true
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "focus-ring group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition duration-200",
        variants[variant],
        className
      )}
    >
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : null}
    </Link>
  );
}
