import { useEffect, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Interactive document checklist. Ticks are kept on this device only, so the
 * citizen can come back to the same list while gathering papers.
 */
export default function DocumentChecklist({ slug, documents = [], eligibility }) {
  const storageKey = `js_docs_${slug}`;
  const [checked, setChecked] = useState([]);

  useEffect(() => {
    try {
      const raw = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
      setChecked(Array.isArray(raw) ? raw.filter((d) => documents.includes(d)) : []);
    } catch {
      setChecked([]);
    }
  }, [storageKey, documents]);

  const toggle = (doc) => {
    const next = checked.includes(doc) ? checked.filter((d) => d !== doc) : [...checked, doc];
    setChecked(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  };

  const reset = () => {
    setChecked([]);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      /* storage unavailable */
    }
  };

  const total = documents.length;
  const done = checked.length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12.5px] font-semibold text-foreground">
          {done} of {total} ready
        </p>
        {done > 0 && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-[11.5px] font-medium text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      <div
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-valuenow={done}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label="Documents ready"
      >
        <div
          className="h-full rounded-full bg-[hsl(var(--india-green))] transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="mt-3 grid gap-0.5">
        {documents.map((doc) => {
          const isChecked = checked.includes(doc);
          return (
            <li key={doc}>
              <label className="flex cursor-pointer items-start gap-2.5 rounded-lg px-1 py-1.5 hover:bg-secondary/60">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(doc)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors",
                    isChecked
                      ? "border-[hsl(var(--india-green))] bg-[hsl(var(--india-green))] text-white"
                      : "border-input bg-background",
                  )}
                >
                  {isChecked && <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />}
                </span>
                <span
                  className={cn(
                    "text-[13.5px] leading-relaxed",
                    isChecked
                      ? "text-muted-foreground line-through decoration-muted-foreground/40"
                      : "text-foreground/85",
                  )}
                >
                  {doc}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 rounded-xl bg-secondary px-3 py-2 text-[12.5px] leading-relaxed text-muted-foreground">
        <strong className="text-foreground">Eligibility:</strong> {eligibility}
      </p>
      <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
        Tick what you already have. Your ticks are saved on this device only.
      </p>
    </div>
  );
}