import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  Check,
  Copy,
  Download,
  FileText,
  Loader2,
  Pencil,
  Printer,
  RefreshCw,
  Save,
  Sparkles,
  Square,
  Volume2,
  Wand2,
  X,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import MicButton from "@/components/voice/MicButton";
import ApplicationDocument, { buildFullText } from "@/components/writer/ApplicationDocument";
import useVoiceInput from "@/hooks/useVoiceInput";
import { extractVoiceFormDetails, generateApplication } from "@/lib/server-fns";
import { buildApplicationTemplate } from "@/lib/civicEngine";
import { matchCategories, serviceCategories } from "@/lib/serviceCategories";
import { useLang } from "@/lib/LanguageContext";
import { useAuth } from "@/lib/AuthContext";
import { base44 } from "@/api/base44Client";

const printStyles = `
@media print {
  header, footer, .no-print { display: none !important; }
  body { background: #fff !important; }
  .print-area { box-shadow: none !important; border: 0 !important; padding: 0 !important; }
}
`;

const DETAIL_FIELDS = [
  { key: "name", label: "Your name", ph: "Ramesh Kumar" },
  { key: "district", label: "District", ph: "Jaipur" },
  { key: "address", label: "Address / locality", ph: "House 12, Ward 4, Sanganer" },
  { key: "contact", label: "Contact number (optional)", ph: "Optional" },
  { key: "dates", label: "Since when?", ph: "18 November 2026" },
  { key: "reference", label: "Consumer / reference no. (if any)", ph: "Optional" },
];

const DEMO_SCENARIOS = [
  {
    label: "⚡ Power Outage (Hinglish)",
    text: "Mera naam Ramesh Sharma hai, main Sanganer Jaipur se bol raha hoon. Hamare Ward 14 mein pichhle 3 din se bijli nahi aa rahi hai, consumer number 449201 hai.",
  },
  {
    label: "💧 Water Supply (Hindi)",
    text: "मेरा नाम सुनीता देवी है, पता प्लॉट 22 मानसरोवर जयपुर। पिछले एक सप्ताह से हमारे मोहल्ले में पीने के पानी की सप्लाई बंद है।",
  },
  {
    label: "🛣️ Damaged Road (English)",
    text: "My name is Arvind Verma from Malviya Nagar, Jaipur. The main lane near Block C has deep potholes since last month causing daily accidents.",
  },
];

export default function ApplicationWriter({ initialProblem = "", initialCategory = "" }) {
  const { lang, speechLang } = useLang();
  const { user } = useAuth();
  const callGenerate = useServerFn(generateApplication);
  const callExtract = useServerFn(extractVoiceFormDetails);

  const [problem, setProblem] = useState(initialProblem);
  const [docLang, setDocLang] = useState(lang === "en" ? "en" : "hi");
  const [categorySlug, setCategorySlug] = useState(initialCategory);
  const [details, setDetails] = useState({
    name: "",
    address: "",
    district: "",
    contact: "",
    dates: "",
    reference: "",
  });
  const [showDetails, setShowDetails] = useState(false);
  const [doc, setDoc] = useState(null);
  const [busy, setBusy] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ subject: "", body: "" });
  const [saved, setSaved] = useState(false);

  const docRef = useRef(null);
  const prefillRef = useRef(false);

  const autoFillFromText = async (spokenText) => {
    if (!spokenText || spokenText.trim().length < 8) return;
    setExtracting(true);
    try {
      const res = await callExtract({ data: { transcript: spokenText.trim() } });
      if (res?.ok && res.extracted) {
        const ex = res.extracted;
        const hasAnyField = ex.name || ex.district || ex.address || ex.contact || ex.dates || ex.reference;
        if (hasAnyField) {
          setDetails((prev) => ({
            name: ex.name || prev.name,
            district: ex.district || prev.district,
            address: ex.address || prev.address,
            contact: ex.contact || prev.contact,
            dates: ex.dates || prev.dates,
            reference: ex.reference || prev.reference,
          }));
          setShowDetails(true);
          setNotice("Voice auto-fill extracted your personal details into the form below.");
        }
        if (ex.category_slug) setCategorySlug(ex.category_slug);
      }
    } catch {
      /* keep user text intact if extraction fails */
    } finally {
      setExtracting(false);
    }
  };

  const { supported, listening, interim, error, toggle } = useVoiceInput({
    lang: speechLang,
    onResult: (text) => {
      const combined = problem ? `${problem} ${text}` : text;
      setProblem(combined);
      autoFillFromText(combined);
    },
  });

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (initialProblem && !prefillRef.current) {
      prefillRef.current = true;
      setProblem(initialProblem);
      if (initialCategory) setCategorySlug(initialCategory);
      autoFillFromText(initialProblem);
    }
  }, [initialProblem]);

  useEffect(() => {
    setDocLang(lang === "en" ? "en" : "hi");
  }, [lang]);

  useEffect(() => {
    if (categorySlug || problem.trim().length < 8) return;
    const match = matchCategories(problem, 1)[0];
    if (match) setCategorySlug(match.category.slug);
  }, [problem, categorySlug]);

  const toggleReadAloud = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !doc) {
      setNotice("Read-aloud audio is not supported in this browser.");
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(buildFullText(doc));
    utterance.lang = docLang === "hi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const generate = async (languageOverride) => {
    const targetLang = languageOverride || docLang;
    if (languageOverride) setDocLang(languageOverride);
    if (problem.trim().length < 10) {
      setNotice("Please describe your problem in a little more detail (at least a sentence).");
      return;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
    setBusy(true);
    setNotice("");
    setSaved(false);
    setEditing(false);

    try {
      const response = await callGenerate({
        data: {
          problem: problem.trim(),
          language: targetLang,
          categorySlug: categorySlug || undefined,
          details,
        },
      });

      if (response?.ok && response.result?.body) {
        setDoc({ ...response.result, mode: "ai" });
      } else {
        setDoc(buildApplicationTemplate({ problem, language: targetLang, details, categorySlug }));
        setNotice(
          "Assisted mode: live AI is unavailable, so this draft was prepared from the standard format. Please review every line before submitting.",
        );
      }
    } catch {
      setDoc(buildApplicationTemplate({ problem, language: targetLang, details, categorySlug }));
      setNotice(
        "Assisted mode: live AI is unavailable, so this draft was prepared from the standard format. Please review every line before submitting.",
      );
    } finally {
      setBusy(false);
    }
  };

  const startEdit = () => {
    setDraft({ subject: doc.subject || "", body: doc.body || "" });
    setEditing(true);
  };

  const applyEdit = () => {
    setDoc((prev) => ({ ...prev, subject: draft.subject, body: draft.body }));
    setEditing(false);
    setSaved(false);
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(buildFullText(doc));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setNotice("Copying is blocked in this browser. Please select the text and copy it manually.");
    }
  };

  const downloadPdf = async () => {
    if (!docRef.current) return;
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const canvas = await html2canvas(docRef.current, { scale: 2, backgroundColor: "#ffffff" });
      const pdf = new jsPDF("p", "mm", "a4");
      const width = 210;
      const height = (canvas.height * width) / canvas.width;
      let remaining = height;
      let position = 0;
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, position, width, height);
      remaining -= 297;
      while (remaining > 0) {
        position = remaining - height;
        pdf.addPage();
        pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, position, width, height);
        remaining -= 297;
      }
      pdf.save(`jan-sahayak-application-${Date.now()}.pdf`);
    } catch {
      setNotice("The PDF could not be generated here. Use Print and choose 'Save as PDF' instead.");
    }
  };

  const downloadDoc = () => {
    const html = `<html><head><meta charset="utf-8"></head><body style="font-family:Georgia,serif;font-size:12pt;line-height:1.8;white-space:pre-wrap">${buildFullText(
      doc,
    )
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")}</body></html>`;
    const blob = new Blob([html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jan-sahayak-application-${Date.now()}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const saveToDashboard = async () => {
    if (!user || !doc) return;
    try {
      await base44.entities.Application.create({
        title: doc.subject || "Application",
        language: docLang,
        category_slug: doc.category_slug || categorySlug || "",
        department: doc.department || "",
        recipient: doc.recipient || "",
        subject: doc.subject || "",
        body: doc.body || "",
        applicant_name: details.name,
        address: details.address,
        district: details.district,
        contact: details.contact,
        problem,
        status: "draft",
        mode: doc.mode === "assisted" ? "assisted" : "ai",
      });
      setSaved(true);
    } catch {
      setNotice("Could not save to your dashboard. Please try again.");
    }
  };

  return (
    <>
      <style>{printStyles}</style>
      <PageHero
        eyebrow="AI application writer"
        title="Your voice. Your words. A proper government application."
        description="Speak naturally with your name, address, and problem. Jan Sahayak auto-fills your details, identifies the department, and prepares a formal application in Hindi or English that you can listen to, edit, and print."
      />

      <div className="container-page grid gap-6 py-8 lg:grid-cols-2 lg:py-10">
        <section className="no-print space-y-5">
          <div className="rounded-3xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <span className="text-[11.5px] font-medium text-muted-foreground mr-1">Try sample:</span>
              {DEMO_SCENARIOS.map((demo) => (
                <button
                  key={demo.label}
                  type="button"
                  onClick={() => {
                    setProblem(demo.text);
                    autoFillFromText(demo.text);
                  }}
                  className="rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {demo.label}
                </button>
              ))}
            </div>

            <label htmlFor="problem" className="field-label">
              What is your problem?
            </label>
            <textarea
              id="problem"
              value={listening && interim ? `${problem} ${interim}`.trim() : problem}
              onChange={(e) => setProblem(e.target.value)}
              rows={5}
              placeholder="Mera naam Ramesh hai, main Jaipur ke Sanganer se bol raha hoon. Hamare area mein pichhle teen din se bijli nahi aa rahi hai."
              className="field-input resize-none text-[14px] leading-relaxed"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <MicButton
                  listening={listening}
                  onClick={toggle}
                  size="sm"
                  label={listening ? "Stop recording" : "Speak & auto-fill"}
                />
                <span className="text-[12px] text-muted-foreground">
                  {listening
                    ? "Listening… mention your name, area & issue."
                    : supported
                      ? "Speak once — details auto-fill below."
                      : "Voice input not supported here — please type."}
                </span>
              </div>

              {problem.trim().length >= 12 && (
                <button
                  type="button"
                  onClick={() => autoFillFromText(problem)}
                  disabled={extracting}
                  className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11.5px] font-semibold text-foreground hover:bg-secondary/80 disabled:opacity-50"
                >
                  {extracting ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Wand2 className="h-3 w-3" />
                  )}
                  {extracting ? "Extracting…" : "Auto-fill details"}
                </button>
              )}
            </div>

            {error && <p className="mt-3 text-[12px] text-destructive">{error}</p>}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="category" className="field-label">
                  Service category
                </label>
                <select
                  id="category"
                  value={categorySlug}
                  onChange={(e) => setCategorySlug(e.target.value)}
                  className="field-input"
                >
                  <option value="">Let Jan Sahayak decide</option>
                  {serviceCategories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="doclang" className="field-label">
                  Application language
                </label>
                <select
                  id="doclang"
                  value={docLang}
                  onChange={(e) => setDocLang(e.target.value)}
                  className="field-input"
                >
                  <option value="hi">Formal Hindi</option>
                  <option value="en">Formal English</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              className="mt-4 text-[12.5px] font-semibold text-primary underline-offset-2 hover:underline"
            >
              {showDetails ? "Hide my details" : "Add / review my details (recommended)"}
            </button>

            {showDetails && (
              <div className="mt-4 grid gap-3 rounded-2xl bg-secondary/60 p-4 sm:grid-cols-2">
                {DETAIL_FIELDS.map((field) => (
                  <div key={field.key}>
                    <label htmlFor={field.key} className="field-label text-[12.5px]">
                      {field.label}
                    </label>
                    <input
                      id={field.key}
                      value={details[field.key]}
                      onChange={(e) => setDetails({ ...details, [field.key]: e.target.value })}
                      placeholder={field.ph}
                      className="field-input bg-background"
                    />
                  </div>
                ))}
                <p className="text-[11px] leading-relaxed text-muted-foreground sm:col-span-2">
                  Never enter an OTP, password, Aadhaar number or bank details. Only add what the
                  application actually needs.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => generate()}
              disabled={busy}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Preparing your application…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Generate formal application
                </>
              )}
            </button>

            {notice && (
              <p className="mt-3 rounded-xl bg-accent/10 px-3 py-2 text-[12px] leading-relaxed text-foreground">
                {notice}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-border bg-secondary/40 p-4 text-[12px] leading-relaxed text-muted-foreground">
            Jan Sahayak never invents an officer&apos;s name, a fee or a deadline. Where the exact
            recipient is unknown, the application addresses the competent authority and leaves the
            placeholders for you to fill at the office.
          </div>
        </section>

        <section className="space-y-4">
          {!doc ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-secondary/20 p-8 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-card text-muted-foreground ring-1 ring-border">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-4 max-w-xs text-[14px] font-semibold text-foreground">
                Your application will appear here
              </p>
              <p className="mt-1.5 max-w-xs text-[12.5px] leading-relaxed text-muted-foreground">
                Describe the problem by voice or pick a sample above, then press generate. You can
                listen to the draft aloud or edit every line before printing.
              </p>
            </div>
          ) : (
            <>
              <div className="no-print flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={toggleReadAloud}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-semibold transition-colors ${
                    speaking
                      ? "bg-destructive text-destructive-foreground"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  {speaking ? (
                    <>
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      Stop audio
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {docLang === "hi" ? "सुनें (Listen)" : "Listen"}
                    </>
                  )}
                </button>

                {!editing ? (
                  <button
                    type="button"
                    onClick={startEdit}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground hover:bg-secondary"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={applyEdit}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-2 text-[12px] font-semibold text-primary-foreground"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Apply edits
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      Cancel
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => generate()}
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground hover:bg-secondary disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Regenerate
                </button>

                <button
                  type="button"
                  onClick={() => generate(docLang === "hi" ? "en" : "hi")}
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground hover:bg-secondary disabled:opacity-50"
                >
                  {docLang === "hi" ? "In English" : "हिंदी में"}
                </button>

                <button
                  type="button"
                  onClick={copyText}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground hover:bg-secondary"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {copied ? "Copied" : "Copy text"}
                </button>

                <button
                  type="button"
                  onClick={downloadPdf}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-2 text-[12px] font-semibold text-accent-foreground hover:bg-accent/90"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  PDF
                </button>

                <button
                  type="button"
                  onClick={downloadDoc}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground hover:bg-secondary"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  .doc
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground hover:bg-secondary"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print
                </button>

                {user && (
                  <button
                    type="button"
                    onClick={saveToDashboard}
                    disabled={saved}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-[12px] font-semibold text-foreground hover:bg-secondary disabled:opacity-60"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    {saved ? "Saved" : "Save"}
                  </button>
                )}
              </div>

              {editing ? (
                <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
                  <div>
                    <label htmlFor="edit-subject" className="field-label text-[12.5px]">
                      Subject
                    </label>
                    <input
                      id="edit-subject"
                      value={draft.subject}
                      onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-body" className="field-label text-[12.5px]">
                      Body of the application
                    </label>
                    <textarea
                      id="edit-body"
                      value={draft.body}
                      onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                      rows={16}
                      className="field-input resize-y text-[13px] leading-relaxed"
                    />
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Keep the meaning intact. Do not add facts that did not happen.
                  </p>
                </div>
              ) : (
                <ApplicationDocument ref={docRef} doc={doc} />
              )}

              {doc.missing && doc.missing.length > 0 && (
                <div className="no-print rounded-2xl border border-accent/30 bg-accent/[0.06] p-4">
                  <p className="text-[12.5px] font-semibold text-foreground">
                    A few details would make this stronger
                  </p>
                  <p className="mt-1 text-[12px] text-muted-foreground">{doc.missing.join(", ")}</p>
                  <button
                    type="button"
                    onClick={() => setShowDetails(true)}
                    className="mt-2 text-[12px] font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    Add them and regenerate
                  </button>
                </div>
              )}

              <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
                <p className="text-[12px] leading-relaxed text-muted-foreground">
                  Submitting? Follow the{" "}
                  <Link
                    to="/complaint"
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    complaint guidance
                  </Link>{" "}
                  for your category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined" && "speechSynthesis" in window) {
                      window.speechSynthesis.cancel();
                      setSpeaking(false);
                    }
                    setDoc(null);
                    setProblem("");
                    setNotice("");
                    setSaved(false);
                  }}
                  className="text-[12px] font-semibold text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                >
                  Start a new application
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </>
  );
}

