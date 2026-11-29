import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Compass, HeartHandshake, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Image } from "@/components/ui/image";

const COMMUNITY_IMAGE =
  "https://media.base44.com/images/public/6b0841c3ddcb55f4a16613c2/78207ff121278bd3e46d4313ef1c7afc_generated_image.png";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About Jan Sahayak" },
      {
        name: "description",
        content:
          "Why Jan Sahayak exists: the barriers citizens face with government services, and how voice-first, multilingual assistance reduces them.",
      },
    ],
  }),
  component: AboutPage,
});

const barriers = [
  "They do not know which department handles their problem.",
  "They cannot find the correct government website among look-alike pages.",
  "They struggle with complicated procedures and official language.",
  "They do not know how to write a formal application.",
  "They face language barriers — the forms are rarely in their language.",
  "They lack confidence in using online government services.",
  "They are unfamiliar with digital complaint procedures.",
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Jan Sahayak"
        title="A citizen should not need to understand government procedures to ask for help."
        description="Jan Sahayak began with a simple observation: the hardest part of a civic complaint is often not the problem itself, but working out who to tell and how to say it."
      />

      <div className="container-page grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-[30px]">The problem we saw</h2>
          <p className="mt-3 prose-civic">
            Government services exist for citizens, but reaching them assumes a level of procedural
            knowledge that most people were never taught. A person who can explain a problem
            perfectly at home is often stuck at a form that asks for the wrong kind of language.
          </p>
          <ul className="mt-5 grid gap-2.5">
            {barriers.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-foreground/85">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_70px_-45px_rgba(12,26,46,.6)]">
          <Image
            src={COMMUNITY_IMAGE}
            alt="A family using a phone together to get civic assistance."
            className="aspect-[4/3] w-full"
            fittingType="fill"
          />
        </div>
      </div>

      <div className="container-page grid gap-4 pb-14 sm:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-6">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/8 text-primary dark:bg-primary/15">
            <Target className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-[17px] font-semibold text-foreground">Mission</h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            To make government services easier to understand and access through intelligent,
            multilingual and voice-based technology.
          </p>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/12 text-accent">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-[17px] font-semibold text-foreground">Vision</h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            A future where every citizen can understand their rights, access relevant public services
            and communicate their problems without unnecessary technical or language barriers.
          </p>
        </section>
      </div>

      <div className="container-page pb-16">
        <section className="rounded-3xl border border-border bg-secondary/40 p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-background text-primary ring-1 ring-border">
              <Building2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-[18px] font-semibold text-foreground">What we are, and what we are not</h2>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="flex items-center gap-2 text-[13.5px] font-semibold text-[hsl(var(--india-green))]">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                We are
              </p>
              <ul className="mt-2.5 grid gap-1.5 text-[13px] leading-relaxed text-muted-foreground">
                <li>An independent civic assistance platform.</li>
                <li>A guide to the correct department and the correct form.</li>
                <li>A writer of formal applications that you review and own.</li>
                <li>A directory of official government portals with review dates.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="flex items-center gap-2 text-[13.5px] font-semibold text-destructive">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                We are not
              </p>
              <ul className="mt-2.5 grid gap-1.5 text-[13px] leading-relaxed text-muted-foreground">
                <li>A government department or an official government website.</li>
                <li>An authority that can accept, decide or resolve a complaint.</li>
                <li>A replacement for the office, the officer or the law.</li>
                <li>A guarantor of any outcome or timeline.</li>
              </ul>
            </div>
          </div>

          <p className="mt-5 text-[13px] leading-relaxed text-muted-foreground">
            Jan Sahayak is designed to support citizens, not to replace government departments or
            official authorities. Every decision about a service, a benefit or a grievance remains
            with the responsible authority.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground"
            >
              Explore the services
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/feedback"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-[12.5px] font-semibold text-foreground hover:bg-secondary"
            >
              Tell us what to improve
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}