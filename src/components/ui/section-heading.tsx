import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
  className
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <span
        className={cn(
          "eyebrow",
          invert &&
            "border-white/15 bg-white/10 text-ocean-400 before:bg-ocean-400"
        )}
      >
        {eyebrow}
      </span>
      <h2
        className={cn(
          "section-title mt-6 text-balance",
          invert && "!text-white"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "body-large mt-6 max-w-2xl",
            align === "center" && "mx-auto",
            invert && "!text-white/65"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
