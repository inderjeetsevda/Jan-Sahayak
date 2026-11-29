import { useEffect, useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader2, Search, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import ResourceCard from "@/components/services/ResourceCard";
import { base44 } from "@/api/base44Client";
import { DIRECTORY_REVIEWED, getCategory, serviceCategories } from "@/lib/serviceCategories";

export const Route = createFileRoute("/_site/resources")({
  validateSearch: (search) => ({
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Government Resources — Jan Sahayak" },
      {
        name: "description",
        content:
          "A directory of official government portals with the responsible department, the reason each one is relevant and the date it was last reviewed.",
      },
    ],
  }),
  component: ResourcesPage,
});

function builtInResources() {
  const seen = new Set();
  const list = [];
  serviceCategories.forEach((cat) => {
    cat.complaintChannels.forEach((ch) => {
      if (seen.has(ch.url)) return;
      seen.add(ch.url);
      list.push({
        id: `${cat.slug}-${ch.url}`,
        name: ch.name,
        department: cat.department,
        description: ch.why,
        url: ch.url,
        category_slug: cat.slug,
        verified: true,
        scope: ch.url.includes("rajasthan") ? "state" : "national",
        online: true,
        offline: false,
        last_reviewed: DIRECTORY_REVIEWED,
      });
    });
  });
  return list;
}

function ResourcesPage() {
  const { category: categoryParam } = Route.useSearch();
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(categoryParam || "all");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const page = await base44.entities.GovernmentResource.filter(
          {},
          { sort: "-created_date", limit: 100 },
        );
        if (!cancelled) setRecords(page?.items || []);
      } catch {
        if (!cancelled) setRecords([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setActive(categoryParam || "all");
  }, [categoryParam]);

  const source = records.length > 0 ? records : builtInResources();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return source.filter((r) => {
      const matchesCategory = active === "all" || r.category_slug === active;
      if (!matchesCategory) return false;
      if (!q) return true;
      return [r.name, r.department, r.description, r.url]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [source, active, query]);

  return (
    <>
      <PageHero
        eyebrow="Official government resources"
        title="Real government portals, with the department named."
        description="Every link below points to a government domain. Each card shows who is responsible, why the portal matters and when the entry was last reviewed. Opening a portal does not register a complaint."
      >
        <div className="relative max-w-xl">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by department, service or portal name…"
            aria-label="Search government resources"
            className="w-full rounded-full border border-border bg-background py-3.5 pl-11 pr-11 text-[14px] text-foreground shadow-sm placeholder:text-muted-foreground/70 focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-secondary"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </PageHero>

      <div className="container-page py-10">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActive("all")}
            className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors ${
              active === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            All services
          </button>
          {serviceCategories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setActive(c.slug)}
              className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                active === c.slug
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {records.length === 0 && !loading && (
          <p className="mt-6 rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-[12.5px] leading-relaxed text-muted-foreground">
            The administrator has not added extra directory entries yet, so the built-in verified
            directory is shown. Every entry still names the department and the review date.
          </p>
        )}

        {loading ? (
          <div className="mt-10 flex items-center justify-center gap-2 text-[13px] text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Loading the resource directory…
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-[15px] font-semibold text-foreground">No resource matches that search</p>
            <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-relaxed text-muted-foreground">
              Try the department name instead, or open the service category to see its channels.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onReport={(r) =>
                  navigate({ to: "/feedback", search: { resource: r.name, category: r.category_slug } })
                }
              />
            ))}
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-border bg-secondary/40 p-4 text-[12px] leading-relaxed text-muted-foreground">
          <strong className="text-foreground">How to read this directory:</strong> a{" "}
          <span className="font-semibold text-[hsl(var(--india-green))]">verified official</span> badge
          means an administrator has confirmed the domain and the department. An entry marked{" "}
          <span className="font-semibold">not yet verified</span> is shown for information only and
          should not be treated as authoritative. If a link is broken or outdated, use{" "}
          <em>Report issue</em> on the card.
        </div>
      </div>
    </>
  );
}