import { useEffect, useState } from "react";
import { AlertTriangle, Bot, Loader2, Square, User, Volume2 } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { prewarmSpeech, speak, speechLangFor, stopSpeaking } from "@/lib/voice";
import { cn } from "@/lib/utils";

export default function ChatBubble({ message }) {
  const isUser = message.role === "user";
  const { lang } = useLang();
  const [audioState, setAudioState] = useState("idle"); // idle | loading | playing

  useEffect(() => {
    if (!isUser && message.content) {
      prewarmSpeech(message.content, speechLangFor(lang));
    }
  }, [isUser, message.content, lang]);

  useEffect(() => {
    return () => {
      if (audioState !== "idle") stopSpeaking();
    };
  }, [audioState]);

  const toggleListen = () => {
    if (audioState !== "idle") {
      stopSpeaking();
      setAudioState("idle");
      return;
    }
    setAudioState("loading");
    const started = speak(message.content, speechLangFor(lang), {
      onStart: () => setAudioState("playing"),
      onEnd: () => setAudioState("idle"),
      onError: () => setAudioState("idle"),
    });
    if (!started) setAudioState("idle");
  };

  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <span
        className={cn(
          "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full",
          isUser ? "bg-primary text-primary-foreground" : "bg-accent/15 text-accent",
        )}
        aria-hidden="true"
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </span>

      <div className={cn("min-w-0 max-w-[86%]", isUser && "text-right")}>
        <div
          className={cn(
            "inline-block rounded-2xl px-4 py-3 text-left text-[14px] leading-relaxed",
            isUser
              ? "rounded-tr-sm bg-primary text-primary-foreground"
              : "rounded-tl-sm border border-border bg-card text-foreground",
          )}
        >
          <p className="whitespace-pre-wrap break-words">{message.content}</p>

          {!isUser && (
            <div className="mt-2.5 flex items-center justify-between border-t border-border/60 pt-2">
              <button
                type="button"
                onClick={toggleListen}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  audioState !== "idle"
                    ? "bg-destructive/10 text-destructive"
                    : "bg-secondary text-foreground hover:bg-secondary/80",
                )}
              >
                {audioState === "loading" ? (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                    Preparing audio…
                  </>
                ) : audioState === "playing" ? (
                  <>
                    <Square className="h-3 w-3" aria-hidden="true" />
                    Stop audio
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3 w-3" aria-hidden="true" />
                    {lang === "en" ? "Listen" : "सुनें (Listen)"}
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {message.demo && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <AlertTriangle className="h-3 w-3" aria-hidden="true" />
            Assisted mode — prepared without live AI. Please verify details.
          </p>
        )}
      </div>
    </div>
  );
}
