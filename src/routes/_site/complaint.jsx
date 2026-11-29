import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Info,
  Loader2,
  Save,
  ShieldAlert,
  Upload,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CategoryIcon from "@/components/CategoryIcon";
import { serviceCategories, getCategory, matchCategories } from "@/lib/serviceCategories";
import { useAuth } from "@/lib/AuthContext";
import { base44 } from "@/api/base44Client";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_site/complaint")({
  validateSearch: (search) => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Complaint Registration Guidance — Jan Sahayak" },
      {
        name: "description",
        content:
          "Prepare your complaint, find the official channel for your department, and understand exactly what each submission state means.",
      },
    ],
  }),
  component: ComplaintPage,
});

const STAGES = [
  { key: "draft", label: "Draft prepared", hint: "Your complaint is written but not sent anywhere." },
  { key: "ready", label: "Ready for submission", hint: "All required details are filled in." },
  { key: "redirected", label: "Redirected to official portal", hint: "You opened the government channel." },
  { key: "submitted_externally", label: "Submitted outside Jan Sahayak", hint: "You submitted it yourself on the portal." },
  { key: "confirmed", label: "Reference number recorded", hint: "The portal gave you a number — keep it safe." },
];

function ComplaintPage() {
  const search = Route.useSearch();
  const { user, navigateToLogin } = useAuth();

  const guessed = useMemo(() => {
    if (!search.q) return "";
    return matchCategories(search.q, 1)[0]?.category.slug || "";
  }, [search.q]);

  const [form, setForm] = useState({
    applicant_name: "",
    state: "Rajasthan",
    district: "",
    city: "",
    ward: "",
    category_slug: guessed,
    description: search.q || "",
    incident_dates: "",
    contact: "",
  });
  const [stage, setStage] = useState("draft");
  const [reference, setReference] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const category = form.category_slug ? getCategory(form.category_slug) : null;
  const ready = form.description.trim().length >= 20 && Boolean(form.category_slug);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setMessage("");
  };

  const saveDraft = async (nextStage) => {
    setError("");
    if (!ready) {
      setError("Please choose a category and describe the complaint in at least a sentence.");
      return;
    }
    if (!user) {
      setError("Sign in to save this draft to your dashboard. You can still use the guidance and links without an account.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        department: category?.department || "",
        status: nextStage || stage,
        reference_number: reference,
        channel_name: category?.complaintChannels?.[0]?.name || "",
        channel_url: category?.complaintChannels?.[0]?.url || "",
      };
      if (savedId) {
        await base44.entities.ComplaintDraft.update(savedId, payload);
      } else {
        const record = await base44.entities.ComplaintDraft.create(payload);
        setSavedId(record.id);
      }
      setStage(nextStage || stage);
      setMessage("Draft saved to your dashboard.");
    } catch {
      setError("Could not save the draft. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const openChannel = (channel) => {
    window.open(channel.url, "_blank", "noopener,noreferrer");
    setStage((prev) => (prev === "draft" || prev === "ready" ? "redirected" : prev));
    setMessage(
      "You have been redirected to the official portal. Jan Sahayak has not submitted anything — complete the form there to register the complaint.",
    );
  };

  return (
    <>
      <PageHero
        eyebrow="Complaint assistance"
        title="From your problem to the official counter — step by step."
        description="Prepare the complaint, find the channel that actually accepts it, and understand what each stage means. Jan Sahayak never submits on your behalf unless an authorised integration exists."
      />

      <div className="container-page grid gap-6 py-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          <section className="rounded-3xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-[15.5px] font-semibold text-foreground">1. Complaint details</h2>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              Only fill what is needed. Never enter an OTP, password, Aadhaar number or bank details.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="category_slug" className="field-label">
                  Complaint category
                </label>
                <select
                  id="category_slug"
                  value={form.category_slug}
                  onChange={(e) => update("category_slug", e.target.value)}
                  className="field-input"
                >
                  <option value="">Select a category</option>
                  {serviceCategories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="applicant_name" className="field-label">
                  Your name
                </label>
                <input
                  id="applicant_name"
                  value={form.applicant_name}
                  onChange={(e) => update("applicant_name", e.target.value)}
                  className="field-input"
                  placeholder="As you want it on the complaint"
                />
              </div>

              <div>
                <label htmlFor="state" className="field-label">
                  State
                </label>
                <input
                  id="state"
                  value={form.state}
                  onChange={(e) => update("state", e.target.value)}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="district" className="field-label">
                  District
                </label>
                <input
                  id="district"
                  value={form.district}
                  onChange={(e) => update("district", e.target.value)}
                  className="field-input"
                  placeholder="e.g. Jaipur"
                />
              </div>

              <div>
                <label htmlFor="city" className="field-label">
                  City / village
                </label>
                <input
                  id="city"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="ward" className="field-label">
                  Ward / locality
                </label>
                <input
                  id="ward"
                  value={form.ward}
                  onChange={(e) => update("ward", e.target.value)}
                  className="field-input"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="description" className="field-label">
                  What happened?
                </label>
                <textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  rows={4}
                  className="field-input resize-none text-[13.5px] leading-relaxed"
                  placeholder="Describe the problem, the place and what you have already tried."
                />
              </div>

              <div>
                <label htmlFor="incident_dates" className="field-label">
                  Since when?
                </label>
                <input
                  id="incident_dates"
                  value={form.incident_dates}
                  onChange={(e) => update("incident_dates", e.target.value)}
                  className="field-input"
                  placeholder="e.g. 18 November 2026"
                />
              </div>

              <div>
                <label htmlFor="contact" className="field-label">
                  Contact (optional)
                </label>
                <input
                  id="contact"
                  value={form.contact}
                  onChange={(e) => update("contact", e.target.value)}
                  className="field-input"
                  placeholder="Only if you want a callback"
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-destructive/8 px-3 py-2 text-[12px] leading-relaxed text-destructive">
                {error}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => saveDraft("ready")}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-[13px] font-semibold text-primary-foreground disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                {savedId ? "Update saved draft" : "Save draft"}
              </button>
              <Link
                to="/writer"
                search={{ q: form.description }}
                className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-[13px] font-semibold text-foreground hover:bg-secondary"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Generate formal application
              </Link>
            </div>

            {!user && (
              <p className="mt-3 text-[12px] text-muted-foreground">
                <button
                  type="button"
                  onClick={() => navigateToLogin()}
                  className="font-semibold text-primary underline-offset-2 hover:underline"
                >
                  Sign in
                </button>{" "}
                to save this draft. Everything else on this page works without an account.
              </p>
            )}

            {message && (
              <p className="mt-3 rounded-xl bg-[hsl(var(--india-green))]/10 px-3 py-2 text-[12px] leading-relaxed text-foreground">
                {message}
              </p>
            )}
          </section>

          <section className="rounded-3xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-[15.5px] font-semibold text-foreground">2. Where to submit</h2>

            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl border border-border p-4">
                <div className="flex items-center gap-2">
                  <ExternalLink className="h-4 w-4 text-primary" aria-hidden="true" />
                  <p className="text-[13.5px] font-semibold text-foreground">
                    A. Official government portal
                  </p>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                  The department registers the complaint itself. You keep the reference number.
                </p>
                {category ? (
                  <ul className="mt-3 grid gap-2">
                    {category.complaintChannels.map((ch) => (
                      <li key={ch.url} className="rounded-xl bg-secondary/60 p-3">
                        <p className="text-[12.5px] font-semibold text-foreground">{ch.name}</p>
                        <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">
                          {ch.why}
                        </p>
                        <button
                          type="button"
                          onClick={() => openChannel(ch)}
                          className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground"
                        >
                          Open portal
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[12px] text-muted-foreground">
                    Choose a category above to see the channels for that department.
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-border p-4">
                <div className="flex items-center gap-2">
                  <Download className="h-4 w-4 text-primary" aria-hidden="true" />
                  <p className="text-[13.5px] font-semibold text-foreground">
                    B. Downloadable application
                  </p>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                  Print the formal application and submit it at the office, keeping a receipt copy.
                </p>
                <Link
                  to="/writer"
                  search={{ q: form.description }}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[11.5px] font-semibold text-foreground hover:bg-secondary"
                >
                  Prepare the application
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-2xl border border-dashed border-border p-4">
                <div className="flex items-center gap-2">
                  <Upload className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <p className="text-[13.5px] font-semibold text-foreground">
                    C. Authorised API submission
                  </p>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                  Not available. No authorised government submission interface is configured for this
                  platform, so Jan Sahayak cannot file a complaint for you and will never pretend it
                  did. When such an interface becomes available for a department, it will be enabled
                  here.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-[15.5px] font-semibold text-foreground">
              3. Record the reference number
            </h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
              After you submit on the official portal, enter the number it gave you. This is the only
              proof of registration.
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="Reference / acknowledgement number"
                className="field-input flex-1"
              />
              <button
                type="button"
                onClick={() => saveDraft("confirmed")}
                disabled={saving || !reference.trim()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-[13px] font-semibold text-accent-foreground disabled:opacity-50"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Record
              </button>
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-[14px] font-semibold text-foreground">Submission status</h2>
            <ol className="mt-3 grid gap-3">
              {STAGES.map((s) => {
                const active = s.key === stage;
                const done = STAGES.findIndex((x) => x.key === stage) >= STAGES.findIndex((x) => x.key === s.key);
                return (
                  <li key={s.key} className="flex gap-2.5">
                    <span
                      className={cn(
                        "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold",
                        done
                          ? "border-[hsl(var(--india-green))] bg-[hsl(var(--india-green))] text-white"
                          : "border-border text-muted-foreground",
                      )}
                    >
                      {done ? "✓" : ""}
                    </span>
                    <div>
                      <p
                        className={cn(
                          "text-[12.5px] font-semibold",
                          active ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {s.label}
                      </p>
                      <p className="text-[11px] leading-relaxed text-muted-foreground">{s.hint}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 flex items-start gap-1.5 border-t border-border pt-3 text-[11px] leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              A status here is your own record. It is not confirmation from the department.
            </p>
          </section>

          {category && (
            <section className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-2.5">
                <CategoryIcon icon={category.icon} accent={category.accent} />
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold leading-snug text-foreground">
                    {category.name}
                  </p>
                  <p className="text-[11.5px] text-muted-foreground">{category.nameHi}</p>
                </div>
              </div>
              <p className="mt-3 flex items-start gap-1.5 text-[12px] leading-relaxed text-muted-foreground">
                <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {category.department}
              </p>
              <Link
                to="/services/$slug"
                params={{ slug: category.slug }}
                className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary"
              >
                Documents and procedure
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </section>
          )}

          <section className="rounded-2xl border border-destructive/25 bg-destructive/[0.04] p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
              <ShieldAlert className="h-4 w-4 text-destructive" aria-hidden="true" />
              Danger to life?
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
              Call 112 now. A civic complaint is not the right route for an emergency.
            </p>
            <a
              href="tel:112"
              className="mt-2.5 inline-flex rounded-full bg-destructive px-3 py-1.5 text-[12px] font-semibold text-destructive-foreground"
            >
              Call 112
            </a>
          </section>
        </aside>
      </div>
    </>
  );
}