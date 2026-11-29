import { Link } from "@tanstack/react-router";
import { Info, ShieldCheck } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

export default function DisclaimerBar() {
  const { t } = useLang();

  return (
    <div className="border-b border-border/60 bg-secondary/60">
      <div className="container-page flex items-start gap-2 py-2 text-[11.5px] leading-snug text-muted-foreground sm:items-center">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent sm:mt-0" aria-hidden="true" />
        <p>
          <span className="font-semibold text-foreground">{t("disclaimer")}</span>{" "}
          <span className="hidden sm:inline">
            Official links open government portals; we never register a complaint on your behalf without an authorised channel.
          </span>
        </p>
      </div>
    </div>
  );
}

export function TrustNote({ children }) {
  return (
    <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-muted-foreground">
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--india-green))]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function FooterLink({ to, children }) {
  return (
    <Link to={to} className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground">
      {children}
    </Link>
  );
}