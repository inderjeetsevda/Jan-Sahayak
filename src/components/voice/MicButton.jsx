import { Mic, Square } from "lucide-react";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: "h-11 w-11",
  md: "h-14 w-14",
  lg: "h-20 w-20",
};

const ICONS = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

export default function MicButton({ listening, onClick, size = "md", label, className, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={listening}
      aria-label={label || (listening ? "Stop listening" : "Start speaking")}
      className={cn(
        "relative grid shrink-0 place-items-center rounded-full transition-all duration-300",
        SIZES[size],
        listening
          ? "mic-pulse bg-destructive text-destructive-foreground shadow-[0_0_0_8px_rgba(220,38,38,.12)]"
          : "bg-accent text-accent-foreground shadow-[0_14px_34px_-14px_rgba(245,146,30,.75)] hover:scale-[1.04]",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      {listening ? (
        <Square className={ICONS[size]} fill="currentColor" aria-hidden="true" />
      ) : (
        <Mic className={ICONS[size]} strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}