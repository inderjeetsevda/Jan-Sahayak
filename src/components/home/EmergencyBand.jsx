import { Phone, ShieldAlert } from "lucide-react";
import { emergencyContacts } from "@/lib/serviceCategories";

export default function EmergencyBand() {
  return (
    <section className="container-page pb-16 sm:pb-20" aria-labelledby="emergency-heading">
      <div className="rounded-2xl border border-destructive/25 bg-destructive/[0.04] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-destructive/10 text-destructive">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="emergency-heading" className="text-[15px] font-semibold text-foreground">
                Is someone in immediate danger?
              </h2>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                Call the emergency number first. A civic complaint can wait; a life cannot.
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap gap-2">
            {emergencyContacts.map((c) => (
              <li key={c.number}>
                <a
                  href={`tel:${c.number}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-semibold text-foreground transition-colors hover:border-destructive/40"
                >
                  <Phone className="h-3 w-3 text-destructive" aria-hidden="true" />
                  {c.number}
                  <span className="font-normal text-muted-foreground">{c.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}