import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import LanguagePicker from "@/components/LanguagePicker";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/AuthContext";
import { useLang } from "@/lib/LanguageContext";
import { cn } from "@/lib/utils";

export default function SiteHeader() {
  const { t } = useLang();
  const { user, isLoadingAuth, logout, navigateToLogin } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    if (!open) setMoreOpen(false);
  }, [open]);

  const primary = [
    { to: "/services", label: t("services") },
    { to: "/assistant", label: t("assistant") },
    { to: "/writer", label: t("writer") },
    { to: "/complaint", label: t("complaint") },
  ];

  const secondary = [
    { to: "/how-it-works", label: t("howItWorks") },
    { to: "/resources", label: "Government Resources" },
    { to: "/about", label: t("about") },
    { to: "/help", label: t("help") },
  ];

  const allLinks = [{ to: "/", label: t("home") }, ...primary, ...secondary];

  const handleLogout = async () => {
    await logout();
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="container-page flex h-[68px] items-center justify-between gap-4">
        <Link to="/" aria-label="Jan Sahayak home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {primary.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-foreground bg-secondary" }}
              className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {t("more")}
            </button>
            {moreOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="fixed inset-0 z-10 cursor-default"
                  onClick={() => setMoreOpen(false)}
                />
                <div className="absolute left-0 z-20 mt-2 w-56 overflow-hidden rounded-2xl border border-border bg-popover p-1.5 shadow-xl">
                  {secondary.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguagePicker />
          <ThemeToggle />
          {isLoadingAuth ? (
            <div className="h-9 w-24 animate-pulse rounded-full bg-secondary" />
          ) : user ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[13.5px] font-medium text-foreground hover:bg-secondary"
              >
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                {t("dashboard")}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label={t("logout")}
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => navigateToLogin()}
                className="rounded-full px-3 py-2 text-[13.5px] font-medium text-foreground hover:bg-secondary"
              >
                {t("login")}
              </button>
              <Button
                onClick={() => navigateToLogin()}
                className="rounded-full bg-primary px-4 text-[13.5px] font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {t("signup")}
                <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav aria-label="Mobile" className="container-page grid gap-1 py-4">
            {allLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeProps={{ className: "bg-secondary text-foreground" }}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
              <LanguagePicker />
              <ThemeToggle />
            </div>

            <div className="mt-3 grid gap-2">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground",
                    )}
                  >
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    {t("dashboard")}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                    }}
                    className="rounded-xl border border-border px-4 py-3 text-sm font-medium text-muted-foreground"
                  >
                    {t("logout")}
                  </button>
                </>
              ) : (
                <Button
                  onClick={() => {
                    setOpen(false);
                    navigateToLogin();
                  }}
                  className="w-full rounded-xl bg-primary py-6 text-sm font-semibold text-primary-foreground"
                >
                  {t("login")} / {t("signup")}
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}