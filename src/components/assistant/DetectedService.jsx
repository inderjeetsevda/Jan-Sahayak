import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, FileText } from "lucide-react";
import CategoryIcon from "@/components/CategoryIcon";
import { getCategory } from "@/lib/serviceCategories";

export default function DetectedService({ slug, intent, problemSummary = "" }) {
  const category = slug ? getCategory(slug) : null;

  if (!category) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/60 p-4">
        <p className="text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">
          Detected service
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          Keep describing your problem — once the department is clear, it will appear here with the
          documents and the official channel.
        </p>
        {problemSummary && (
          <Link
            to="/writer"
            search={{ q: problemSummary }}
            className="mt-3 inline-flex w-full items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            Draft application from chat
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
        Detected service
      </p>
      <div className="mt-3 flex items-start gap-3">
        <CategoryIcon icon={category.icon} accent={category.accent} />
        <div className="min-w-0">
          <p className="text-[14.5px] font-semibold leading-snug text-foreground">{category.name}</p>
          <p className="mt-0.5 text-[12px] text-muted-foreground">{category.nameHi}</p>
        </div>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[12px] leading-relaxed text-muted-foreground">
        <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {category.department}
      </p>

      {intent && (
        <p className="mt-2 text-[11px] uppercase tracking-wide text-muted-foreground/80">
          Intent: {intent.replace(/_/g, " ")}
        </p>
      )}

      <div className="mt-4 grid gap-2">
        <Link
          to="/writer"
          search={{ q: problemSummary, category: category.slug }}
          className="inline-flex items-center justify-between rounded-xl bg-primary px-3.5 py-2.5 text-[12.5px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Draft application from chat
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link
          to="/services/$slug"
          params={{ slug: category.slug }}
          className="inline-flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          See full guidance
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
