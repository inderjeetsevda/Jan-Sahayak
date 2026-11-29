import { ExternalLink, ShieldCheck } from "lucide-react";

const points = [
  {
    title: "Official links lead to official sources",
    body: "Every government link in the directory points to a government domain, names the department responsible, and shows the date the directory entry was last reviewed.",
  },
  {
    title: "AI-generated applications need your review",
    body: "The assistant prepares the draft; you read it, correct it and approve it. Nothing is submitted without you.",
  },
  {
    title: "Your personal information is protected",
    body: "We never ask for OTPs, passwords, Aadhaar numbers or bank credentials. Voice is transcribed in your browser and recordings are not stored.",
  },
  {
    title: "Registration is confirmed only by an authorised channel",
    body: "Clicking a government link is not a complaint. A complaint counts as registered only when the official portal gives you a reference number.",
  },
  {
    title: "No guarantee of government action",
    body: "Jan Sahayak helps you reach the right door. The decision, timeline and outcome belong entirely to the responsible authority.",
  },
];

export default function TrustPanel() {
  return (
    <section className="container-page py-16 sm:py-20" aria-labelledby="trust-heading">
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-10">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[hsl(var(--india-green))]/10 text-[hsl(var(--india-green))]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="eyebrow">Trust and transparency</p>
            <h2 id="trust-heading" className="mt-1 text-2xl font-bold sm:text-3xl">
              What we promise, and what we never claim.
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {points.map((p) => (
            <div key={p.title}>
              <h3 className="text-[14.5px] font-semibold text-foreground">{p.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-[12.5px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Official portals are marked and opened in a new tab
          </span>
          <span>Unverified information is labelled as unverified</span>
          <span>You can delete your saved data at any time</span>
        </div>
      </div>
    </section>
  );
}