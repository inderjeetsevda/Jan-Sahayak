import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileText,
  Loader2,
  MessageSquare,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { base44 } from "@/api/base44Client";
import { useLang } from "@/lib/LanguageContext";
import { LANGUAGES } from "@/lib/i18n";
import { formatDate, STATUS_LABELS } from "@/lib/format";
import { getCategory } from "@/lib/serviceCategories";

export const Route = createFileRoute("/_authed/dashboard")({
  head: () => ({ meta: [{ title: "My Dashboard — Jan Sahayak" }] }),
  component: DashboardPage,
});

function EmptyRow({ children }) {
  return (
    <div className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-[12.5px] text-muted-foreground">
      {children}
    </div>
  );
}

function DashboardPage() {
  const { user } = Route.useRouteContext();
  const { lang, setLang } = useLang();

  const [applications, setApplications] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [confirmWipe, setConfirmWipe] = useState(false);
  const [notice, setNotice] = useState("");

  const load = async () => {
    try {
      const [appsPage, complaintsPage, sessionsPage] = await Promise.all([
        base44.entities.Application.filter({}, { sort: "-created_date", limit: 30 }),
        base44.entities.ComplaintDraft.filter({}, { sort: "-created_date", limit: 30 }),
        base44.entities.ConversationSession.filter({}, { sort: "-created_date", limit: 20 }),
      ]);
      setApplications(appsPage?.items || []);
      setComplaints(complaintsPage?.items || []);
      setSessions(sessionsPage?.items || []);
    } catch {
      setApplications([]);
      setComplaints([]);
      setSessions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    try {
      const raw = JSON.parse(window.localStorage.getItem("js_recent_services") || "[]");
      setRecent(Array.isArray(raw) ? raw : []);
    } catch {
      setRecent([]);
    }
  }, []);

  const removeOne = async (entity, id) => {
    setBusyId(id);
    try {
      await base44.entities[entity].delete(id);
      if (entity === "Application") setApplications((prev) => prev.filter((x) => x.id !== id));
      if (entity === "ComplaintDraft") setComplaints((prev) => prev.filter((x) => x.id !== id));
      if (entity === "ConversationSession") setSessions((prev) => prev.filter((x) => x.id !== id));
      setNotice("Deleted.");
    } catch {
      setNotice("Could not delete that item. Please try again.");
    } finally {
      setBusyId("");
    }
  };

  const wipeAll = async () => {
    setBusyId("all");
    try {
      await Promise.all([
        ...applications.map((a) => base44.entities.Application.delete(a.id)),
        ...complaints.map((c) => base44.entities.ComplaintDraft.delete(c.id)),
        ...sessions.map((s) => base44.entities.ConversationSession.delete(s.id)),
      ]);
      setApplications([]);
      setComplaints([]);
      setSessions([]);
      setConfirmWipe(false);
      setNotice("All saved data has been deleted.");
    } catch {
      setNotice("Some items could not be deleted. Please try again.");
    } finally {
      setBusyId("");
    }
  };

  return (
    <>
      <PageHero
        eyebrow="My dashboard"
        title={`Namaste${user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}.`}
        description="Your applications, complaint drafts and conversations in one place. Delete anything you no longer need — nothing is kept without your action."
      >
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/writer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New application
          </Link>
          <Link
            to="/complaint"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-[12.5px] font-semibold text-foreground hover:bg-secondary"
          >
            Complaint help
          </Link>
          <Link
            to="/assistant"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-[12.5px] font-semibold text-foreground hover:bg-secondary"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Voice assistant
          </Link>
        </div>
      </PageHero>

      <div className="container-page py-10">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "Saved applications", value: applications.length },
            { label: "Complaint drafts", value: complaints.length },
            { label: "Saved conversations", value: sessions.length },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-4">
              <p className="font-display text-2xl font-extrabold text-primary">{s.value}</p>
              <p className="mt-0.5 text-[12px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {notice && (
          <p className="mt-4 rounded-xl bg-secondary px-3 py-2 text-[12.5px] text-muted-foreground">
            {notice}
          </p>
        )}

        {loading ? (
          <div className="mt-10 flex items-center justify-center gap-2 text-[13px] text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Loading your activity…
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                Saved applications
              </h2>
              <div className="mt-3 grid gap-2.5">
                {applications.length === 0 ? (
                  <EmptyRow>
                    No applications yet.{" "}
                    <Link to="/writer" className="font-semibold text-primary underline-offset-2 hover:underline">
                      Write your first one
                    </Link>
                    .
                  </EmptyRow>
                ) : (
                  applications.map((a) => (
                    <div key={a.id} className="rounded-xl border border-border p-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-semibold text-foreground">
                            {a.subject || a.title}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                            {a.department || "Department not set"} · {formatDate(a.created_date)} ·{" "}
                            {a.language === "en" ? "English" : "Hindi"}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeOne("Application", a.id)}
                          disabled={busyId === a.id}
                          aria-label="Delete application"
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <details className="mt-2">
                        <summary className="cursor-pointer text-[11.5px] font-semibold text-primary">
                          View document
                        </summary>
                        <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap rounded-lg bg-secondary/60 p-3 text-[11.5px] leading-relaxed text-foreground">
                          {a.body}
                        </pre>
                      </details>
                    </div>
                  ))
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                Complaint drafts
              </h2>
              <div className="mt-3 grid gap-2.5">
                {complaints.length === 0 ? (
                  <EmptyRow>
                    No complaint drafts yet.{" "}
                    <Link to="/complaint" className="font-semibold text-primary underline-offset-2 hover:underline">
                      Start one
                    </Link>
                    .
                  </EmptyRow>
                ) : (
                  complaints.map((c) => {
                    const cat = getCategory(c.category_slug);
                    return (
                      <div key={c.id} className="rounded-xl border border-border p-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-semibold text-foreground">
                              {cat ? cat.name : c.category_slug}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
                              {c.description}
                            </p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                              <span className="rounded-full bg-secondary px-2 py-0.5 text-[10.5px] font-medium text-muted-foreground">
                                {STATUS_LABELS[c.status] || c.status}
                              </span>
                              {c.reference_number && (
                                <span className="rounded-full bg-[hsl(var(--india-green))]/12 px-2 py-0.5 text-[10.5px] font-semibold text-[hsl(var(--india-green))]">
                                  Ref: {c.reference_number}
                                </span>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeOne("ComplaintDraft", c.id)}
                            disabled={busyId === c.id}
                            aria-label="Delete complaint draft"
                            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:opacity-40"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
                <MessageSquare className="h-4 w-4 text-primary" aria-hidden="true" />
                Saved conversations
              </h2>
              <div className="mt-3 grid gap-2.5">
                {sessions.length === 0 ? (
                  <EmptyRow>
                    Nothing saved yet. Open the{" "}
                    <Link to="/assistant" className="font-semibold text-primary underline-offset-2 hover:underline">
                      voice assistant
                    </Link>{" "}
                    and press Save.
                  </EmptyRow>
                ) : (
                  sessions.map((s) => (
                    <div key={s.id} className="flex items-start justify-between gap-3 rounded-xl border border-border p-3.5">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-foreground">{s.title}</p>
                        <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                          {s.message_count || 0} messages · {formatDate(s.created_date)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeOne("ConversationSession", s.id)}
                        disabled={busyId === s.id}
                        aria-label="Delete conversation"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:opacity-40"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-card p-5">
              <h2 className="text-[15px] font-semibold text-foreground">Profile and preferences</h2>
              <div className="mt-3 grid gap-3">
                <div className="rounded-xl bg-secondary/60 p-3.5">
                  <p className="text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Signed in as
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-foreground">
                    {user?.full_name || "Citizen"}
                  </p>
                  <p className="text-[12px] text-muted-foreground">{user?.email}</p>
                </div>

                <div>
                  <label htmlFor="pref-lang" className="field-label">
                    Preferred language
                  </label>
                  <select
                    id="pref-lang"
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    className="field-input"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.native}
                      </option>
                    ))}
                  </select>
                </div>

                {recent.length > 0 && (
                  <div>
                    <p className="field-label">Recently visited services</p>
                    <div className="flex flex-wrap gap-1.5">
                      {recent.map((slug) => {
                        const cat = getCategory(slug);
                        if (!cat) return null;
                        return (
                          <Link
                            key={slug}
                            to="/services/$slug"
                            params={{ slug }}
                            className="rounded-full border border-border px-2.5 py-1 text-[11.5px] text-muted-foreground hover:text-foreground"
                          >
                            {cat.name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="rounded-xl border border-destructive/25 bg-destructive/[0.04] p-3.5">
                  <p className="text-[12.5px] font-semibold text-foreground">Delete my saved data</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                    Permanently removes every application, complaint draft and conversation saved by
                    you. This cannot be undone.
                  </p>
                  {confirmWipe ? (
                    <div className="mt-2.5 flex gap-2">
                      <button
                        type="button"
                        onClick={wipeAll}
                        disabled={busyId === "all"}
                        className="rounded-lg bg-destructive px-3 py-1.5 text-[11.5px] font-semibold text-destructive-foreground disabled:opacity-60"
                      >
                        {busyId === "all" ? "Deleting…" : "Yes, delete everything"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmWipe(false)}
                        className="rounded-lg border border-border px-3 py-1.5 text-[11.5px] font-semibold text-foreground"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmWipe(true)}
                      className="mt-2.5 rounded-lg border border-destructive/40 px-3 py-1.5 text-[11.5px] font-semibold text-destructive"
                    >
                      Delete all my data
                    </button>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </>
  );
}