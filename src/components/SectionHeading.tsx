import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "right";
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "mb-10 max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-right",
      )}
    >
      {eyebrow && (
        <span className={cn("eyebrow", light && "eyebrow-light")}>
          <span className="h-px w-7 bg-amber" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl font-black leading-[1.25] tracking-tight sm:text-4xl",
          light ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-base leading-8", light ? "text-white/65" : "text-ink/70")}>
          {description}
        </p>
      )}
    </div>
  );
}
