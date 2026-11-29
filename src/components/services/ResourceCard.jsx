import { BadgeCheck, ExternalLink, ShieldQuestion } from "lucide-react";
import { getCategory } from "@/lib/serviceCategories";

function formatReviewed(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
}

export default function ResourceCard({ resource, onReport }) {
  const category = resource.category_slug ? getCategory(resource.category_slug) : null;
  const reviewed = formatReviewed(resource.last_reviewed);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center gap-2">
        {resource.verified ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[hsl(var(--india-green))]/12 px-2 py-0.5 text-[10.5px] font-semibold text-[hsl(var(--india-green))]">
            <BadgeCheck className="h-3 w-3" aria-hidden="true" />
            Verified official
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10.5px] font-semibold text-muted-foreground">
            <ShieldQuestion className="h-3 w-3" aria-hidden="true" />
            Not yet verified
          </span>
        )}
        {category && (
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[10.5px] font-medium text-muted-foreground">
            {category.name}
          </span>
        )}
        {resource.scope && (
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[10.5px] font-medium capitalize text-muted-foreground">
            {resource.scope}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-[15.5px] font-semibold leading-snug text-foreground">{resource.name}</h3>
      <p className="mt-1 text-[12.5px] font-medium text-primary">{resource.department}</p>
      {resource.description && (
        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">{resource.description}</p>
      )}

      {(resource.online || resource.offline) && (
        <p className="mt-3 text-[12px] text-muted-foreground">
          {resource.online ? "Online" : ""}
          {resource.online && resource.offline ? " and " : ""}
          {resource.offline ? "offline at the office" : ""}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
        <span className="text-[11px] text-muted-foreground">
          {reviewed ? `Reviewed ${reviewed}` : "Review date not recorded"}
        </span>
        <div className="flex items-center gap-3">
          {onReport && (
            <button
              type="button"
              onClick={() => onReport(resource)}
              className="text-[11px] font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
            >
              Report issue
            </button>
          )}
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-[11.5px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Open official portal
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
