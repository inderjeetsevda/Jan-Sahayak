import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { serviceCategories } from "@/lib/serviceCategories";
import CategoryIcon from "@/components/CategoryIcon";

export default function CategoryStrip() {
  return (
    <section className="container-page py-16 sm:py-20" aria-labelledby="categories-heading">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Government service directory</p>
          <h2 id="categories-heading" className="mt-2 text-3xl font-bold sm:text-[34px]">
            Find the right department, faster.
          </h2>
          <p className="mt-2 max-w-xl prose-civic">
            Twelve everyday categories, each with the responsible department, documents needed and
            the official complaint channel. Tap any one to see the full guidance.
          </p>
        </div>
        <Link
          to="/services"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
        >
          Browse all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {serviceCategories.map((cat) => (
          <Link
            key={cat.slug}
            to="/services/$slug"
            params={{ slug: cat.slug }}
            className="group flex items-start gap-3.5 rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_14px_34px_-24px_rgba(12,26,46,.45)]"
          >
            <CategoryIcon icon={cat.icon} accent={cat.accent} />
            <span className="min-w-0">
              <span className="block text-[14.5px] font-semibold leading-snug text-foreground">
                {cat.name}
              </span>
              <span className="mt-0.5 block text-[12.5px] text-muted-foreground">{cat.nameHi}</span>
            </span>
            <ArrowRight
              className="ml-auto mt-2 h-4 w-4 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}