import {
  Building2,
  Coins,
  Droplets,
  Fingerprint,
  GraduationCap,
  HeartPulse,
  Landmark,
  LayoutGrid,
  Route,
  ShieldCheck,
  Wheat,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS = {
  Droplets,
  Zap,
  Route,
  Building2,
  Wheat,
  Fingerprint,
  Coins,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  Landmark,
  LayoutGrid,
};

const TINTS = {
  sky: "bg-sky-50 text-sky-700 dark:bg-sky-500/12 dark:text-sky-300",
  amber: "bg-amber-50 text-amber-700 dark:bg-amber-500/12 dark:text-amber-300",
  slate: "bg-slate-100 text-slate-700 dark:bg-slate-400/12 dark:text-slate-300",
  teal: "bg-teal-50 text-teal-700 dark:bg-teal-500/12 dark:text-teal-300",
  indigo: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/12 dark:text-indigo-300",
  emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/12 dark:text-emerald-300",
  blue: "bg-blue-50 text-blue-700 dark:bg-blue-500/12 dark:text-blue-300",
  rose: "bg-rose-50 text-rose-700 dark:bg-rose-500/12 dark:text-rose-300",
  orange: "bg-orange-50 text-orange-700 dark:bg-orange-500/12 dark:text-orange-300",
  violet: "bg-violet-50 text-violet-700 dark:bg-violet-500/12 dark:text-violet-300",
};

export default function CategoryIcon({ icon, accent = "slate", className, size = "md" }) {
  const Icon = ICONS[icon] || LayoutGrid;
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : "h-11 w-11 rounded-xl";
  const glyph = size === "lg" ? "h-6 w-6" : "h-5 w-5";

  return (
    <span className={cn("grid shrink-0 place-items-center", box, TINTS[accent] || TINTS.slate, className)}>
      <Icon className={glyph} aria-hidden="true" strokeWidth={1.8} />
    </span>
  );
}