import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, Sparkles, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/services/ServiceCard";
import { matchCategories, serviceCategories } from "@/lib/serviceCategories";

export const Route = createFileRoute("/_site/services/")({
  head: () => ({
    meta: [
      { title: "Explore Government Services — Jan Sahayak" },
      {
        name: "description",
        content:
          "Twelve civic service categories with the responsible department, documents required, procedure and the official complaint channel.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [query, setQuery] = useState("");

  const ranked = useMemo(() => {
    const text = query.trim();
    if (!text) return { matches: [], results: serviceCategories };
    const matches = matchCategories(text, 12);
    const matchedSlugs = matches.map((m) => m.category.slug);
    const lower = text.toLowerCase();
    const byText = serviceCategories.filter(
      (c) =>
        matchedSlugs.includes(c.slug) ||
        c.name.toLowerCase().includes(lower) ||
        c.nameHi.includes(text) ||
        c.summary.toLowerCase().includes(lower),
    );
    const ordered = matches.map((m) => m.category);
    const rest = byText.filter((c) => !matchedSlugs.includes(c.slug));
    return { matches: matches.slice(0, 1), results: [...ordered, ...rest] };
  }, [query]);

  return (
    <>
      <PageHero
        eyebrow="Government service directory"
        title="Tell us the problem. We will point to the right department."
        description="Search in your own words — Hindi, English or Hinglish. Each category shows the responsible department, the documents you need, the steps and the official channel."
      >
        <div className="relative max-w-xl">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="I have not received water supply for five days…"
            aria-label="Describe your problem to find the right service"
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
        {ranked.matches.length > 0 && (
          <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-accent/30 bg-accent/[0.06] px-4 py-3">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <p className="text-[13px] leading-relaxed text-foreground">
              Your problem looks like a <strong>{ranked.matches[0].category.name}</strong> matter.
              That category is shown first — you can still open any other service.
            </p>
          </div>
        )}

        {ranked.results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-[15px] font-semibold text-foreground">No matching service found</p>
            <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-relaxed text-muted-foreground">
              Try describing the problem in one sentence, or ask the voice assistant — it can identify
              the department even when the words are different.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ranked.results.map((category) => (
              <ServiceCard
                key={category.slug}
                category={category}
                matched={ranked.matches[0]?.category.slug === category.slug}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}