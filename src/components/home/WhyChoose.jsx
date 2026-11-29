import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Image } from "@/components/ui/image";

const COMMUNITY_IMAGE =
  "https://media.base44.com/images/public/6b0841c3ddcb55f4a16613c2/78207ff121278bd3e46d4313ef1c7afc_generated_image.png";

const reasons = [
  "No complicated procedures — just explain your problem",
  "Voice-first, so you never have to type a long form",
  "Multilingual support across Hindi, English and regional languages",
  "Easy-to-understand instructions instead of official jargon",
  "Formal application generation in the correct format",
  "Verified government resources with the department named",
  "A citizen-friendly interface built for low digital confidence",
];

export default function WhyChoose() {
  return (
    <section className="border-y border-border bg-secondary/40 py-16 sm:py-20" aria-labelledby="why-heading">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_70px_-45px_rgba(12,26,46,.6)]">
            <Image
              src={COMMUNITY_IMAGE}
              alt="A family looking at a phone together while getting civic assistance."
              className="aspect-[4/3] w-full"
              fittingType="fill"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { k: "12", v: "Service categories" },
              { k: "3", v: "Interface languages" },
              { k: "0", v: "Registration needed" },
            ].map((s) => (
              <div key={s.v} className="rounded-xl border border-border bg-card px-3 py-2.5 text-center">
                <p className="font-display text-lg font-extrabold text-primary">{s.k}</p>
                <p className="mt-0.5 text-[10.5px] leading-tight text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow">Why choose Jan Sahayak</p>
          <h2 id="why-heading" className="mt-2 text-3xl font-bold sm:text-[34px]">
            Built for the citizen, not the counter.
          </h2>
          <ul className="mt-6 grid gap-3">
            {reasons.map((r) => (
              <li key={r} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[hsl(var(--india-green))]/12 text-[hsl(var(--india-green))]">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-[14px] leading-relaxed text-foreground/85">{r}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/about"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all hover:gap-2.5"
          >
            Read our mission <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}