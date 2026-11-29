import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import PageHero from "@/components/PageHero";
import { base44 } from "@/api/base44Client";

export const Route = createFileRoute("/_site/feedback")({
  validateSearch: (search) => ({
    resource: typeof search.resource === "string" ? search.resource : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Send Feedback — Jan Sahayak" },
      {
        name: "description",
        content:
          "Report an incorrect link, outdated information or confusing instructions so the civic directory can be corrected.",
      },
    ],
  }),
  component: FeedbackPage,
});

const TYPES = [
  { value: "incorrect_link", label: "Incorrect or wrong link" },
  { value: "broken_link", label: "Link does not open" },
  { value: "outdated_info", label: "Outdated information" },
  { value: "confusing_instructions", label: "Instructions were confusing" },
  { value: "other", label: "Something else" },
];

function FeedbackPage() {
  const search = Route.useSearch();
  const [form, setForm] = useState({
    type: "incorrect_link",
    message: "",
    resource_name: search.resource || "",
    contact: "",
  });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.message.trim().length < 10) {
      setError("Please describe the issue in at least one sentence.");
      return;
    }
    setBusy(true);
    try {
      await base44.entities.Feedback.create({
        type: form.type,
        message: form.message.trim(),
        resource_name: form.resource_name,
        contact: form.contact,
        page_path:
          typeof window !== "undefined" ? window.location.pathname + window.location.search : "",
        status: "new",
      });
      setDone(true);
    } catch {
      setError("The feedback could not be sent. Please try again in a moment.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Feedback"
        title="Tell us what is wrong or hard to follow."
        description="Wrong links, outdated procedures and confusing wording get fixed when citizens report them. Please do not include personal documents or sensitive details."
      />

      <div className="container-page max-w-2xl py-10">
        {done ? (
          <div className="rounded-3xl border border-border bg-card p-8 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[hsl(var(--india-green))]/12 text-[hsl(var(--india-green))]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[18px] font-semibold text-foreground">Thank you — received</h2>
            <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
              Your report is with the team that maintains the directory. If you left a contact, we may
              reach out to confirm the detail.
            </p>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                setForm({ type: "incorrect_link", message: "", resource_name: "", contact: "" });
              }}
              className="mt-5 rounded-full border border-border px-4 py-2 text-[12.5px] font-semibold text-foreground hover:bg-secondary"
            >
              Send another report
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            <div className="grid gap-4">
              <div>
                <label htmlFor="type" className="field-label">
                  What kind of problem is it?
                </label>
                <select
                  id="type"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="field-input"
                >
                  {TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="resource_name" className="field-label">
                  Which page or resource? (optional)
                </label>
                <input
                  id="resource_name"
                  value={form.resource_name}
                  onChange={(e) => setForm({ ...form, resource_name: e.target.value })}
                  className="field-input"
                  placeholder="e.g. Rajasthan Sampark, or the electricity page"
                />
              </div>

              <div>
                <label htmlFor="message" className="field-label">
                  What is wrong?
                </label>
                <textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className="field-input resize-none text-[13.5px] leading-relaxed"
                  placeholder="Tell us what you expected and what you found."
                />
              </div>

              <div>
                <label htmlFor="contact" className="field-label">
                  Contact (optional)
                </label>
                <input
                  id="contact"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="field-input"
                  placeholder="Email or phone, only if you want a reply"
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-destructive/8 px-3 py-2 text-[12px] text-destructive">
                {error}
              </p>
            )}

            <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">
              Please do not send Aadhaar numbers, OTPs, passwords or uploaded documents. A description
              is enough.
            </p>

            <button
              type="submit"
              disabled={busy}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Send feedback
            </button>
          </form>
        )}
      </div>
    </>
  );
}