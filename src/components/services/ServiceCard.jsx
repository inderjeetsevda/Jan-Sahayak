import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import CategoryIcon from "@/components/CategoryIcon";

export default function ServiceCard({ category, matched = false }) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug: category.slug }}
      className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_20px_40px_-28px_rgba(12,26,46,.5)]"
    >
      {matched && (
        <span className="absolute right-4 top-4 rounded-full bg-accent/12 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
          Best match
        </span>
      )}
      <CategoryIcon icon={category.icon} accent={category.accent} size="lg" />
      <h3 className="mt-4 text-[16px] font-semibold leading-snug text-foreground">{category.name}</h3>
      <p className="mt-0.5 text-[12.5px] text-muted-foreground">{category.nameHi}</p>
      <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted-foreground">{category.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-primary">
        View guidance
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}