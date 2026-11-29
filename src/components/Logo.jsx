import { cn } from "@/lib/utils";

/**
 * Jan Sahayak mark: a speech bubble (the citizen's voice) wrapping a hand of
 * support (assistance), with a saffron spark for hope. Deliberately free of
 * any government emblem.
 */
export default function Logo({ className, showText = true, tone = "dark" }) {
  const textTone = tone === "light" ? "text-white" : "text-foreground";
  const subTone = tone === "light" ? "text-white/60" : "text-muted-foreground";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-[14px] bg-primary shadow-[0_6px_16px_-6px_rgba(11,36,64,0.7)]">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path
            d="M6 9.5A3.5 3.5 0 0 1 9.5 6h13A3.5 3.5 0 0 1 26 9.5v9a3.5 3.5 0 0 1-3.5 3.5H14l-5.6 4.2A1 1 0 0 1 6.8 25.4V22A3.5 3.5 0 0 1 6 19.9z"
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 17.2v-3.4m4.5 3.4V11.4m4.5 5.8v-2.2"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[hsl(var(--india-green))] ring-2 ring-background" />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className={cn("font-display text-[17px] font-extrabold tracking-tight", textTone)}>
            Jan Sahayak
          </span>
          <span className={cn("mt-1 text-[10px] font-medium tracking-[0.08em]", subTone)}>
            आपकी समस्या, हमारी सहायता
          </span>
        </span>
      )}
    </span>
  );
}