import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  Check,
  ExternalLink,
  Loader2,
  Pencil,
  Plus,
  ShieldAlert,
  Trash2,
  X,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { base44 } from "@/api/base44Client";
import { formatDate, STATUS_LABELS } from "@/lib/format";
import { serviceCategories } from "@/lib/serviceCategories";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/admin")({
  head: () => ({ meta: [{ title: "Administration — Jan Sahayak" }] }),
  component: AdminPage,
});

const BLANK = {
  name: "",
  department: "",
  url: "",
  description: "",
  category_slug: "water",
  scope: "state",
  verified: false,
  last_reviewed: "",
  required_documents: "",
  procedure: "",
  online: true,
  offline: false,
};

function AdminPage() {
  const { user } = Route.useRouteContext();
  const isAdmin = user?.role === "admin";

  const [resources, setResources] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(BLANK);
  const [editingId, setEditingId] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [tab, setTab] = useState("resources");

  const load = async () => {
    try {
      const [resPage, fbPage] = await Promise.all([
        base44.entities.GovernmentResource.filter({}, { sort: "-created_date", limit: 200 }),
        base44.entities.Feedback.filter({}, { sort: "-created_date", limit: 100 }),
      ]);
      setResources(resPage?.items || []);
      setFeedback(fbPage?.items || []);
    } catch {
      setNotice("Some records could not be loaded.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) load();
    else setLoading(false);
  }, [isAdmin]);

  const stats = useMemo(
    () => ({
      total: resources.length,
      verified: resources.filter((r) => r.verified).length,
      openFeedback: feedback.filter((f) => f.status !== "resolved").length,
    }),
    [resources, feedback],
  );

  if (!isAdmin) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-md rounded-3xl border border-border bg-card p-8 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-destructive/10 text-destructive">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-[18px] font-semibold text-foreground">Administrators only</h1>
          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
            This area manages verified government resources and citizen feedback. Your account does
            not have administrator access.
          </p>
        </div>
      </div>
    );
  }

  const startEdit = (resource) => {
    setForm({
      name: resource.name || "",
      department: resource.department || "",
      url: resource.url || "",
      description: resource.description || "",
      category_slug: resource.category_slug || "water",
      scope: resource.scope || "state",
      verified: Boolean(resource.verified),
      last_reviewed: resource.last_reviewed || "",
      required_documents: resource.required_documents || "",
      procedure: resource.procedure || "",
      online: resource.online !== false,
      offline: Boolean(resource.offline),
    });
    setEditingId(resource.id);
    setShowForm(true);
    setNotice("");
  };

  const save = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.department.trim() || !form.url.trim()) {
      setNotice("Name, department and URL are required.");
      return;
    }
    if (!/^https:\/\//i.test(form.url.trim())) {
      setNotice("The URL must start with https:// and point to a government domain.");
      return;
    }
    setBusy(true);
    setNotice("");
    try {
      const payload = { ...form, url: form.url.trim(), name: form.name.trim() };
      if (editingId) {
        await base44.entities.GovernmentResource.update(editingId, payload);
        setNotice("Resource updated.");
      } else {
        await base44.entities.GovernmentResource.create(payload);
        setNotice("Resource added to the directory.");
      }
      setForm(BLANK);
      setEditingId("");
      setShowForm(false);
      await load();
    } catch {
      setNotice("The resource could not be saved. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const toggleVerified = async (resource) => {
    try {
      await base44.entities.GovernmentResource.update(resource.id, {
        verified: !resource.verified,
        last_reviewed: !resource.verified
          ? new Date().toISOString().slice(0, 10)
          : resource.last_reviewed,
      });
      await load();
    } catch {
      setNotice("Could not update verification. Please try again.");
    }
  };

  const removeResource = async (id) => {
    try {
      await base44.entities.GovernmentResource.delete(id);
      await load();
      setNotice("Resource removed.");
    } catch {
      setNotice("Could not remove that resource.");
    }
  };

  const setFeedbackStatus = async (id, status) => {
    try {
      await base44.entities.Feedback.update(id, { status });
      await load();
    } catch {
      setNotice("Could not update the feedback status.");
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Administration"
        title="Verified resources, citizen feedback, honest analytics."
        description="Only administrators can change the government directory. Every change is made deliberately — a wrong link costs a citizen a wasted journey."
      />

      <div className="container-page py-8">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "Directory entries", value: stats.total },
            { label: "Verified official", value: stats.verified },
            { label: "Open feedback", value: stats.openFeedback },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-4">
              <p className="font-display text-2xl font-extrabold text-primary">{s.value}</p>
              <p className="mt-0.5 text-[12px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {[
            { key: "resources", label: "Government resources" },
            { key: "feedback", label: "Citizen feedback" },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={cn(
                "rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-colors",
                tab === t.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {notice && (
          <p className="mt-4 rounded-xl bg-secondary px-3 py-2 text-[12.5px] text-foreground">{notice}</p>
        )}

        {loading ? (
          <div className="mt-10 flex items-center justify-center gap-2 text-[13px] text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Loading records…
          </div>
        ) : tab === "resources" ? (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12.5px] text-muted-foreground">
                The built-in directory always appears on service pages. Entries added here appear in
                the searchable resources page.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(BLANK);
                  setEditingId("");
                  setShowForm((v) => !v);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[12.5px] font-semibold text-accent-foreground"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add resource
              </button>
            </div>

            {showForm && (
              <form onSubmit={save} className="rounded-2xl border border-border bg-card p-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="r-name" className="field-label">
                      Portal or service name
                    </label>
                    <input
                      id="r-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="r-department" className="field-label">
                      Department
                    </label>
                    <input
                      id="r-department"
                      value={form.department}
                      onChange={(e) => setForm({ ...form, department: e.target.value })}
                      className="field-input"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="r-url" className="field-label">
                      Official URL (https only)
                    </label>
                    <input
                      id="r-url"
                      value={form.url}
                      onChange={(e) => setForm({ ...form, url: e.target.value })}
                      className="field-input"
                      placeholder="https://"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="r-desc" className="field-label">
                      Why it is relevant
                    </label>
                    <textarea
                      id="r-desc"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      rows={2}
                      className="field-input resize-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="r-category" className="field-label">
                      Service category
                    </label>
                    <select
                      id="r-category"
                      value={form.category_slug}
                      onChange={(e) => setForm({ ...form, category_slug: e.target.value })}
                      className="field-input"
                    >
                      {serviceCategories.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="r-scope" className="field-label">
                      Scope
                    </label>
                    <select
                      id="r-scope"
                      value={form.scope}
                      onChange={(e) => setForm({ ...form, scope: e.target.value })}
                      className="field-input"
                    >
                      <option value="national">National</option>
                      <option value="state">State</option>
                      <option value="district">District</option>
                      <option value="local">Local</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="r-reviewed" className="field-label">
                      Last reviewed
                    </label>
                    <input
                      id="r-reviewed"
                      type="date"
                      value={form.last_reviewed}
                      onChange={(e) => setForm({ ...form, last_reviewed: e.target.value })}
                      className="field-input"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-4 pt-6">
                    <label className="inline-flex items-center gap-2 text-[12.5px] text-foreground">
                      <input
                        type="checkbox"
                        checked={form.verified}
                        onChange={(e) => setForm({ ...form, verified: e.target.checked })}
                        className="h-4 w-4 rounded border-input"
                      />
                      Verified official
                    </label>
                    <label className="inline-flex items-center gap-2 text-[12.5px] text-foreground">
                      <input
                        type="checkbox"
                        checked={form.offline}
                        onChange={(e) => setForm({ ...form, offline: e.target.checked })}
                        className="h-4 w-4 rounded border-input"
                      />
                      Also offline
                    </label>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground disabled:opacity-60"
                  >
                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                    {editingId ? "Save changes" : "Add to directory"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId("");
                      setForm(BLANK);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-[12.5px] font-semibold text-foreground"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {resources.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                <p className="text-[14px] font-semibold text-foreground">No directory entries yet</p>
                <p className="mx-auto mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-muted-foreground">
                  Add the portals your citizens need. Until then, the resources page shows the
                  built-in verified directory.
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-border">
                <table className="w-full text-left">
                  <thead className="bg-secondary/60">
                    <tr>
                      <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Resource
                      </th>
                      <th className="hidden px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground sm:table-cell">
                        Reviewed
                      </th>
                      <th className="px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {resources.map((r) => (
                      <tr key={r.id}>
                        <td className="px-4 py-3">
                          <p className="text-[13px] font-semibold text-foreground">{r.name}</p>
                          <p className="text-[11.5px] text-muted-foreground">{r.department}</p>
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-primary hover:underline"
                          >
                            {r.url}
                            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                          </a>
                        </td>
                        <td className="hidden px-4 py-3 sm:table-cell">
                          <span className="text-[11.5px] text-muted-foreground">
                            {r.last_reviewed ? formatDate(r.last_reviewed) : "—"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => toggleVerified(r)}
                              aria-label={r.verified ? "Mark as unverified" : "Mark as verified"}
                              className={cn(
                                "grid h-8 w-8 place-items-center rounded-lg",
                                r.verified
                                  ? "text-[hsl(var(--india-green))] hover:bg-[hsl(var(--india-green))]/10"
                                  : "text-muted-foreground hover:bg-secondary",
                              )}
                            >
                              <BadgeCheck className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => startEdit(r)}
                              aria-label="Edit resource"
                              className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-secondary"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeResource(r.id)}
                              aria-label="Delete resource"
                              className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {feedback.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                <p className="text-[14px] font-semibold text-foreground">No feedback yet</p>
                <p className="mt-1.5 text-[12.5px] text-muted-foreground">
                  Reports from the feedback form will appear here.
                </p>
              </div>
            ) : (
              feedback.map((f) => (
                <article key={f.id} className="rounded-2xl border border-border bg-card p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-[10.5px] font-semibold text-muted-foreground">
                      {f.type?.replace(/_/g, " ")}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
                        f.status === "resolved"
                          ? "bg-[hsl(var(--india-green))]/12 text-[hsl(var(--india-green))]"
                          : "bg-accent/12 text-accent",
                      )}
                    >
                      {STATUS_LABELS[f.status] || f.status}
                    </span>
                    <span className="text-[11px] text-muted-foreground">{formatDate(f.created_date)}</span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-foreground">{f.message}</p>
                  <p className="mt-1 text-[11.5px] text-muted-foreground">
                    {f.resource_name ? `${f.resource_name} · ` : ""}
                    {f.page_path || "Page not recorded"}
                    {f.contact ? ` · ${f.contact}` : ""}
                  </p>
                  <div className="mt-2.5 flex gap-2">
                    {["new", "reviewing", "resolved"].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setFeedbackStatus(f.id, status)}
                        disabled={f.status === status}
                        className="rounded-lg border border-border px-2.5 py-1 text-[11px] font-semibold capitalize text-muted-foreground disabled:opacity-40 hover:text-foreground"
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}