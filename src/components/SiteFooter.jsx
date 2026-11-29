import { Link } from "@tanstack/react-router";
import Logo from "@/components/Logo";
import { useLang } from "@/lib/LanguageContext";

const columns = [
  {
    title: "Platform",
    links: [
      { to: "/services", label: "Explore Services" },
      { to: "/assistant", label: "Voice Assistant" },
      { to: "/writer", label: "Application Writer" },
      { to: "/complaint", label: "Complaint Help" },
      { to: "/resources", label: "Government Resources" },
    ],
  },
  {
    title: "Learn",
    links: [
      { to: "/how-it-works", label: "How It Works" },
      { to: "/about", label: "About Jan Sahayak" },
      { to: "/help", label: "Help & Support" },
      { to: "/feedback", label: "Send Feedback" },
      { to: "/accessibility", label: "Accessibility" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/legal/privacy", label: "Privacy Policy" },
      { to: "/legal/terms", label: "Terms and Conditions" },
      { to: "/legal/disclaimer", label: "Disclaimer" },
    ],
  },
];

export default function SiteFooter() {
  const { t } = useLang();

  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {t("tagline")} — an independent, voice-first civic assistance platform built to make
              government services understandable for every citizen.
            </p>
            <p className="mt-4 inline-flex rounded-full bg-background px-3 py-1 text-[11px] font-medium text-muted-foreground ring-1 ring-border">
              {t("taglineEn")}
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground">
                {col.title}
              </h3>
              <ul className="mt-3.5 grid gap-2.5">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-background/70 p-4">
          <p className="text-[12.5px] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Disclaimer:</span> {t("disclaimer")} Jan
            Sahayak does not represent any government department and does not guarantee that a
            complaint will be accepted, acted upon or resolved. Official links open government
            portals; the responsible authority alone decides the outcome of any application or
            grievance.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jan Sahayak. Built for citizens.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Emergency: 112</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <Link to="/legal/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link to="/legal/terms" className="hover:text-foreground">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}