import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  FileText,
  Languages,
  LifeBuoy,
  Mic,
  ScrollText,
  Search,
  Send,
  Volume2,
} from "lucide-react";

const facilities = [
  {
    icon: Mic,
    title: "Voice-Based Complaint Assistance",
    description:
      "Speak your problem instead of typing it. Jan Sahayak listens, understands and replies in your own language.",
    to: "/assistant",
    cta: "Start speaking",
  },
  {
    icon: Search,
    title: "Government Service Discovery",
    description:
      "Describe the issue in one sentence and get pointed to the right department instead of guessing.",
    to: "/services",
    cta: "Explore services",
  },
  {
    icon: FileText,
    title: "AI Application Writer",
    description:
      "Turn a spoken explanation into a properly structured formal application, ready to print or submit.",
    to: "/writer",
    cta: "Write an application",
  },
  {
    icon: Languages,
    title: "Multilingual AI Assistant",
    description:
      "Hindi, English, Hinglish and regional languages — speak naturally, the assistant adapts to you.",
    to: "/assistant",
    cta: "Choose a language",
  },
  {
    icon: ScrollText,
    title: "Official Portal Navigation",
    description:
      "Step-by-step help through real government portals, with the department name and review date shown.",
    to: "/resources",
    cta: "See resources",
  },
  {
    icon: Send,
    title: "Complaint Submission Guidance",
    description:
      "Know exactly what to submit, where, and how to keep the reference number afterwards.",
    to: "/complaint",
    cta: "Get guidance",
  },
  {
    icon: Volume2,
    title: "Application Translation",
    description:
      "Draft in one language and produce the final application in formal Hindi or English without losing meaning.",
    to: "/writer",
    cta: "Try translation",
  },
  {
    icon: LifeBuoy,
    title: "Government Procedure Guidance",
    description:
      "Eligibility, documents and steps explained in plain words, with what is verified and what is not.",
    to: "/how-it-works",
    cta: "Learn how it works",
  },
];

export default function FacilityGrid() {
  return (
    <section className="border-y border-border bg-secondary/40 py-16 sm:py-20" aria-labelledby="facilities-heading">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Main facilities</p>
          <h2 id="facilities-heading" className="mt-2 text-3xl font-bold sm:text-[34px]">
            Everything a citizen needs, in one place.
          </h2>
          <p className="mt-2 prose-civic">
            Each facility is a working part of Jan Sahayak — not a demo tile. Open any card to use it
            straight away.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_22px_44px_-30px_rgba(12,26,46,.5)]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/8 text-primary dark:bg-primary/15">
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-accent">
                  {item.cta}
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}