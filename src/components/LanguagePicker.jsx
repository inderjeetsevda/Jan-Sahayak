import { Globe } from "lucide-react";
import { LANGUAGES } from "@/lib/i18n";
import { useLang } from "@/lib/LanguageContext";
import { cn } from "@/lib/utils";

export default function LanguagePicker({ tone = "light", className }) {
  const { lang, setLang } = useLang();
  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <label
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
        tone === "dark"
          ? "border-white/25 text-white/85 hover:border-white/50"
          : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground",
        className,
      )}
    >
      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="sr-only">Choose interface language</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className="cursor-pointer appearance-none bg-transparent pr-1 text-inherit focus:outline-none"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} className="text-foreground">
            {l.native}
          </option>
        ))}
      </select>
      <span className="sr-only">{current.label}</span>
    </label>
  );
}