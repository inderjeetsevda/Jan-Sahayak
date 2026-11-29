import { useEffect } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  ClipboardList,
  ExternalLink,
  FileText,
  Info,
  Mic,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import CategoryIcon from "@/components/CategoryIcon";
import DocumentChecklist from "@/components/services/DocumentChecklist";
import { getCategory, serviceCategories } from "@/lib/serviceCategories";

export const Route = createFileRoute("/_site/services/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.category.name} — Jan Sahayak`
          : "Government service — Jan Sahayak",
      },
      {
        name: "description",
        content: loaderData
          ? loaderData.category.summary
          : "Guidance on the responsible department, documents and official complaint channel.",
      },
    ],
  }),
  component: ServiceDetailPage,
});

function Block({ icon: Icon, title, children }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-secondary text-primary">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <h2 className="text-[15.5px] font-semibold text-foreground">{title}</h2>
      </div>
      <div className="mt-3.5">{children}</div>
    </section>
  );
}

function ServiceDetailPage() {
  const { category } = Route.useLoaderData();

  useEffect(() => {
    try {
      const raw = JSON.parse(window.localStorage.getItem("js_recent_services") || "[]");
      const list = Array.isArray(raw) ? raw : [];
      const next = [category.slug, ...list.filter((s) => s !== category.slug)].slice(0, 6);
      window.localStorage.setItem("js_recent_services", JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  }, [category.slug]);

  return (
    <>
      <div className="border-b border-border bg-secondary/40">
        <div className="container-page py-10 sm:py-14">
          <Link
            to="/services"
            className="text-[12px] font-semibold text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
          >
            ← All government services
          </Link>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
            <CategoryIcon icon={category.icon} accent={category.accent} size="lg" />
            <div className="min-w-0">
              <h1 className="text-[26px] font-bold leading-tight text-foreground sm:text-[36px]">
                {category.name}
              </h1>
              <p className="mt-1 text-[14px] text-muted-foreground">{category.nameHi}</p>
              <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
                {category.intro}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link
              to="/assistant"
              search={{ q: `${category.name} — ${category.commonProblems[0]}` }}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[12.5px] font-semibold text-accent-foreground"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              Ask Jan Sahayak about this
            </Link>
            <Link
              to="/writer"
              search={{ q: "" }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-[12.5px] font-semibold text-foreground hover:bg-secondary"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Write an application
            </Link>
            <Link
              to="/resources"
              search={{ category: category.slug }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-[12.5px] font-semibold text-foreground hover:bg-secondary"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Official resources
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-5 py-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <Block icon={ClipboardList} title="Common problems handled here">
            <ul className="grid gap-2 sm:grid-cols-2">
              {category.commonProblems.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-foreground/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </Block>

          <Block icon={Building2} title="Responsible department">
            <p className="text-[14px] font-medium text-foreground">{category.department}</p>
            <p className="mt-1 text-[13px] text-muted-foreground">{category.departmentHi}</p>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              {category.modes}
            </p>
          </Block>

          <Block icon={FileText} title="Documents and details you will need">
            <DocumentChecklist
              slug={category.slug}
              documents={category.requiredDocuments}
              eligibility={category.eligibility}
            />
          </Block>

          <Block icon={ScrollText} title="Step-by-step procedure">
            <ol className="grid gap-3">
              {category.procedure.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="text-[13.5px] leading-relaxed text-foreground/85">{step}</span>
                </li>
              ))}
            </ol>
          </Block>

          <Block icon={Info} title="Important instructions">
            <ul className="grid gap-2">
              {category.instructions.map((n) => (
                <li key={n} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-foreground/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/50" />
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-3 rounded-xl border border-border bg-secondary/60 px-3 py-2 text-[12.5px] leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Processing:</strong> {category.processingNote}
            </p>
          </Block>

          <Block icon={ShieldCheck} title="Frequently asked questions">
            <div className="divide-y divide-border">
              {category.faqs.map((faq) => (
                <details key={faq.q} className="group py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[13.5px] font-semibold text-foreground">
                    {faq.q}
                    <span className="text-muted-foreground transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </Block>
        </div>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-[14px] font-semibold text-foreground">Official complaint channels</h2>
            <ul className="mt-3 grid gap-3">
              {category.complaintChannels.map((ch) => (
                <li key={ch.url} className="rounded-xl border border-border p-3">
                  <p className="text-[13px] font-semibold leading-snug text-foreground">{ch.name}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{ch.why}</p>
                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground"
                  >
                    Open official portal
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
              Opening a portal does not register a complaint. Only a reference number issued by the
              official portal confirms it.
            </p>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-[14px] font-semibold text-foreground">Official services available</h2>
            <ul className="mt-2.5 grid gap-1.5">
              {category.officialServices.map((s) => (
                <li key={s} className="text-[12.5px] leading-relaxed text-muted-foreground">
                  • {s}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-accent/30 bg-accent/[0.06] p-5">
            <p className="text-[13px] font-semibold text-foreground">Not sure this is the right one?</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
              Describe the problem to the assistant and it will confirm the department before you
              submit anything.
            </p>
            <Link
              to="/assistant"
              className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-primary"
            >
              Open the voice assistant
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </section>

          <section className="rounded-2xl border border-border bg-secondary/40 p-5">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">
              Other categories
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {serviceCategories
                .filter((c) => c.slug !== category.slug)
                .slice(0, 6)
                .map((c) => (
                  <Link
                    key={c.slug}
                    to="/services/$slug"
                    params={{ slug: c.slug }}
                    className="rounded-full border border-border bg-background px-2.5 py-1 text-[11.5px] text-muted-foreground hover:text-foreground"
                  >
                    {c.name}
                  </Link>
                ))}
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}