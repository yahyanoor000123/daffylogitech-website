import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  light = false,
  className
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <Link href="/" aria-label="DaffyLogitech home" className="focus-ring rounded-md">
      <Image
        src={
          light
            ? "/brand/daffy-logitech-logo-light.png"
            : "/brand/daffy-logitech-logo.png"
        }
        alt="DaffyLogitech"
        width={324}
        height={146}
        priority
        className={cn("h-auto w-[190px] object-contain md:w-[220px]", className)}
      />
    </Link>
  );
}
