import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { AlertTriangle, Loader2, Phone, RotateCcw, Save, Send, Volume2, VolumeX } from "lucide-react";
import PageHero from "@/components/PageHero";
import ChatBubble from "@/components/assistant/ChatBubble";
import DetectedService from "@/components/assistant/DetectedService";
import MicButton from "@/components/voice/MicButton";
import useVoiceInput from "@/hooks/useVoiceInput";
import { aiAssist } from "@/lib/server-fns";
import { localAssist } from "@/lib/civicEngine";
import { emergencyContacts } from "@/lib/serviceCategories";
import { speak, stopSpeaking, speechLangFor } from "@/lib/voice";
import { useLang } from "@/lib/LanguageContext";
import { LANGUAGES } from "@/lib/i18n";
import { useAuth } from "@/lib/AuthContext";
import { base44 } from "@/api/base44Client";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_site/assistant")({
  validateSearch: (search) => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Voice Assistant — Jan Sahayak" },
      {
        name: "description",
        content:
          "Speak your problem in your own language. Jan Sahayak understands it, finds the right department and tells you what to do next.",
      },
    ],
  }),
  component: AssistantPage,
});

const QUICK_PROMPTS = [
  "Hamare area mein teen din se bijli nahi aa rahi hai.",
  "हमारे मोहल्ले में पिछले चार दिनों से पानी नहीं आ रहा है।",
  "Mere ghar ke paas sadak par bahut bade gaddhe hain.",
  "Mujhe income certificate banwana hai. Kaise banega?",
];

const GREETING =
  "Namaste! Main Jan Sahayak hoon. Aapki kis samasya mein madad kar sakta hoon?\n\nHello! I am Jan Sahayak. How can I help you today?";

function AssistantPage() {
  const search = Route.useSearch();
  const { lang, setLang, speechLang } = useLang();
  const { user } = useAuth();
  const callAssist = useServerFn(aiAssist);

  const [messages, setMessages] = useState([{ role: "assistant", content: GREETING }]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [detected, setDetected] = useState({ category_slug: "", intent: "" });
  const [emergency, setEmergency] = useState(false);
  const [voiceOut, setVoiceOut] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  const scrollRef = useRef(null);
  const prefillRef = useRef(false);

  const { supported, listening, interim, error, toggle, stop } = useVoiceInput({
    lang: speechLang,
    onResult: (text) => setInput((prev) => (prev ? `${prev} ${text}` : text)),
  });

  useEffect(() => {
    if (search.q && !prefillRef.current) {
      prefillRef.current = true;
      setInput(search.q);
    }
  }, [search.q]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  useEffect(() => () => stopSpeaking(), []);

  const applyResult = (result) => {
    const reply = result?.reply?.trim();
    if (!reply) return;
    setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    setDetected({
      category_slug: result.category_slug || "",
      intent: result.intent || "",
    });
    if (result.emergency) setEmergency(true);
    if (voiceOut) speak(reply, speechLangFor(lang));
  };

  const send = async (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text || thinking) return;

    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setThinking(true);
    setSaved(false);
    setSaveError("");
    stop();

    try {
      const response = await callAssist({
        data: {
          messages: next.slice(-10),
          language: lang,
        },
      });

      if (response?.ok && response.result?.reply) {
        applyResult(response.result);
      } else {
        applyResult(localAssist(text, ["en", "hi", "hinglish"].includes(lang) ? lang : "en"));
      }
    } catch {
      applyResult(localAssist(text, ["en", "hi", "hinglish"].includes(lang) ? lang : "en"));
    } finally {
      setThinking(false);
    }
  };

  const clearConversation = () => {
    stopSpeaking();
    setMessages([{ role: "assistant", content: GREETING }]);
    setDetected({ category_slug: "", intent: "" });
    setEmergency(false);
    setInput("");
    setSaved(false);
  };

  const saveSession = async () => {
    if (!user) return;
    setSaveError("");
    const firstUser = messages.find((m) => m.role === "user");
    try {
      await base44.entities.ConversationSession.create({
        title: (firstUser?.content || "Jan Sahayak conversation").slice(0, 80),
        language: lang,
        intent: detected.intent || "general",
        category_slug: detected.category_slug || "",
        message_count: messages.length,
        messages: messages.slice(0, 40),
      });
      setSaved(true);
    } catch {
      setSaveError("Could not save this conversation. Please try again.");
    }
  };

  return (
    <>
      <PageHero
        eyebrow="AI voice assistant"
        title="Namaste! Tell me your problem, in your own words."
        description="Speak or type in your own language — Hindi, English, Hinglish, Rajasthani, Marathi, Bengali, Tamil or Telugu. Jan Sahayak listens, works out which department handles it and explains the next step. Nothing is submitted anywhere without you."
      />

      <div className="container-page grid gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-10">
        <section className="flex min-h-[560px] flex-col rounded-3xl border border-border bg-secondary/30 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[hsl(var(--india-green))] opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[hsl(var(--india-green))]" />
              </span>
              <span className="text-[12px] font-medium text-muted-foreground">
                {thinking ? "Jan Sahayak is thinking…" : "Ready to listen"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1.5 text-[11.5px] font-medium text-muted-foreground">
                <span className="sr-only">Conversation language</span>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className="cursor-pointer appearance-none bg-transparent text-foreground focus:outline-none"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.native}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={() => {
                  if (voiceOut) stopSpeaking();
                  setVoiceOut((v) => !v);
                }}
                aria-pressed={voiceOut}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11.5px] font-medium",
                  voiceOut
                    ? "border-accent/40 bg-accent/10 text-accent"
                    : "border-border bg-background text-muted-foreground",
                )}
              >
                {voiceOut ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                {voiceOut ? "Voice on" : "Voice off"}
              </button>

              <button
                type="button"
                onClick={clearConversation}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1.5 text-[11.5px] font-medium text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>
          </div>

          {emergency && (
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/[0.06] p-3.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
              <div className="text-[12.5px] leading-relaxed text-foreground">
                <p className="font-semibold">This may be an emergency.</p>
                <p className="text-muted-foreground">
                  Call <a href="tel:112" className="font-semibold text-destructive">112</a> now. A civic
                  complaint can be filed afterwards.
                </p>
              </div>
            </div>
          )}

          <div
            ref={scrollRef}
            className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1"
            style={{ maxHeight: "56vh", minHeight: "280px" }}
            aria-live="polite"
          >
            {messages.map((m, i) => (
              <ChatBubble key={i} message={m} />
            ))}

            {thinking && (
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent/15 text-accent">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                </span>
                <div className="rounded-2xl rounded-tl-sm border border-border bg-card px-4 py-3">
                  <span className="flex gap-1" aria-label="Assistant is typing">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:240ms]" />
                  </span>
                </div>
              </div>
            )}
          </div>

          {messages.length <= 1 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => send(p)}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-left text-[12px] text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {error && (
            <p className="mt-3 rounded-xl bg-destructive/8 px-3 py-2 text-[12px] leading-relaxed text-destructive">
              {error}
            </p>
          )}

          {!supported && (
            <p className="mt-3 text-[11.5px] leading-relaxed text-muted-foreground">
              Voice input is not available in this browser. You can type your problem below — Chrome
              supports speaking on Android and desktop.
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="mt-4 flex items-end gap-2.5 rounded-2xl border border-border bg-background p-2.5"
          >
            <MicButton
              listening={listening}
              onClick={toggle}
              size="sm"
              label={listening ? "Stop recording" : "Start speaking"}
            />
            <label className="flex-1">
              <span className="sr-only">Type your problem</span>
              <textarea
                value={listening && interim ? `${input} ${interim}`.trim() : input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={1}
                placeholder={
                  listening ? "Listening… speak now" : "Type your problem, or press the microphone"
                }
                className="max-h-32 w-full resize-none bg-transparent px-1 py-2 text-[14px] leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={thinking || !input.trim()}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          {listening && (
            <p className="mt-2 flex items-center gap-2 text-[11.5px] text-accent">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Listening — speak naturally, then pause. Your words appear above and can be edited.
            </p>
          )}
        </section>

        <aside className="space-y-4">
          <DetectedService slug={detected.category_slug} intent={detected.intent} problemSummary={messages.filter((m) => m.role === "user").map((m) => m.content).join(" ")} />

          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Emergency
            </p>
            <ul className="mt-2.5 grid gap-1.5">
              {emergencyContacts.slice(0, 4).map((c) => (
                <li key={c.number}>
                  <a
                    href={`tel:${c.number}`}
                    className="flex items-center justify-between rounded-lg px-2 py-1.5 text-[12.5px] hover:bg-secondary"
                  >
                    <span className="text-muted-foreground">{c.label}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                      <Phone className="h-3 w-3 text-destructive" aria-hidden="true" />
                      {c.number}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              This conversation
            </p>
            {user ? (
              <>
                <button
                  type="button"
                  onClick={saveSession}
                  disabled={saved || messages.length < 2}
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-3 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  {saved ? "Saved to your dashboard" : "Save to my dashboard"}
                </button>
                {saveError && <p className="mt-2 text-[11.5px] text-destructive">{saveError}</p>}
              </>
            ) : (
              <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
                <Link to="/login" className="font-semibold text-primary underline-offset-2 hover:underline">
                  Sign in
                </Link>{" "}
                to keep this conversation, your applications and complaint drafts in one place. You
                can use the assistant without signing in.
              </p>
            )}
            <p className="mt-3 border-t border-border pt-3 text-[11px] leading-relaxed text-muted-foreground">
              Voice is transcribed in your browser. Recordings are never stored. Jan Sahayak will
              never ask for an OTP, password, Aadhaar number or bank details.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
