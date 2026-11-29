import { cn } from "@/lib/utils";

export default function PageHero({ eyebrow, title, description, children, tone = "light" }) {
  return (
    <section
      className={cn(
        "border-b border-border",
        tone === "dark" ? "bg-primary text-primary-foreground" : "bg-secondary/40",
      )}
    >
      <div className="container-page py-12 sm:py-16">
        <div className="max-w-3xl">
          {eyebrow && (
            <p
              className={cn(
                "text-[11px] font-semibold uppercase tracking-[0.18em]",
                tone === "dark" ? "text-accent" : "text-accent",
              )}
            >
              {eyebrow}
            </p>
          )}
          <h1
            className={cn(
              "mt-2.5 text-[28px] font-bold leading-[1.12] sm:text-[40px]",
              tone === "dark" ? "text-primary-foreground" : "text-foreground",
            )}
          >
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                "mt-3 text-[14.5px] leading-relaxed sm:text-[15.5px]",
                tone === "dark" ? "text-primary-foreground/75" : "text-muted-foreground",
              )}
            >
              {description}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}