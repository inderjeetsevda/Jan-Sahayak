import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, BookOpen, MessageSquare, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import { emergencyContacts } from "@/lib/serviceCategories";

export const Route = createFileRoute("/_site/help")({
  head: () => ({
    meta: [
      { title: "Help & Support — Jan Sahayak" },
      {
        name: "description",
        content:
          "Answers to common questions about using Jan Sahayak, voice input, privacy and what the platform can and cannot do.",
      },
    ],
  }),
  component: HelpPage,
});

const faqs = [
  {
    q: "Do I need to create an account?",
    a: "No. You can explore every service, use the voice assistant, write an application and follow complaint guidance without signing in. An account only adds saving: your applications, drafts and conversations are kept in one dashboard.",
  },
  {
    q: "Is Jan Sahayak a government website?",
    a: "No. Jan Sahayak is an independent civic assistance platform. It is not affiliated with, endorsed by or operated by any government department. Official links open the government's own portals.",
  },
  {
    q: "Does Jan Sahayak submit my complaint?",
    a: "No. Unless an authorised government submission interface is configured for a department — which it currently is not — Jan Sahayak prepares everything and then hands you over to the official portal or office. It never claims a complaint was registered.",
  },
  {
    q: "The microphone does not work. What should I do?",
    a: "Voice input needs a browser that supports speech recognition, usually Chrome on Android or desktop. Allow microphone permission when the browser asks. If it is still unavailable, type your problem — every feature works with text too.",
  },
  {
    q: "Which languages can I use?",
    a: "The interface works in English, हिन्दी and Hinglish. You can speak in Hindi, English or a mixture, and the assistant replies in the language you chose. Applications can be produced in formal Hindi or formal English.",
  },
  {
    q: "Will my personal details be stored?",
    a: "Only what you type, and only if you choose to save it. Voice recordings are never stored. You can delete all your saved data from the dashboard at any time.",
  },
  {
    q: "The information about a scheme looks wrong. What do I do?",
    a: "Use the feedback form and tell us which page and what is wrong. Verified resources carry a review date; anything unverified is labelled as such. The official portal always overrides this platform.",
  },
  {
    q: "Can Jan Sahayak tell me the status of my complaint?",
    a: "Only if an authorised government interface is available. Otherwise the assistant directs you to the official tracking page and asks you to keep your reference number. It will never invent a status.",
  },
  {
    q: "Is there a fee?",
    a: "No. Jan Sahayak does not charge citizens. Government offices may have their own published fees for certain services — those are paid to the office or portal, never to Jan Sahayak.",
  },
];

function HelpPage() {
  return (
    <>
      <PageHero
        eyebrow="Help & support"
        title="Questions citizens actually ask."
        description="If something here does not answer your question, send feedback — it reaches the people maintaining the directory."
      />

      <div className="container-page grid gap-6 py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
            <h2 className="text-[16px] font-semibold text-foreground">Frequently asked questions</h2>
          </div>
          <div className="mt-4 divide-y divide-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13.5px] font-semibold text-foreground">
                  {f.q}
                  <span className="text-lg leading-none text-muted-foreground transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-destructive/25 bg-destructive/[0.04] p-5">
            <p className="flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
              <AlertTriangle className="h-4 w-4 text-destructive" aria-hidden="true" />
              Emergency numbers
            </p>
            <ul className="mt-2.5 grid gap-1.5">
              {emergencyContacts.map((c) => (
                <li key={c.number}>
                  <a
                    href={`tel:${c.number}`}
                    className="flex items-center justify-between rounded-lg px-2 py-1.5 text-[12.5px] hover:bg-background"
                  >
                    <span className="text-muted-foreground">{c.label}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                      <Phone className="h-3 w-3 text-destructive" aria-hidden="true" />
                      {c.number}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5">
            <p className="flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
              <MessageSquare className="h-4 w-4 text-primary" aria-hidden="true" />
              Still stuck?
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
              Send feedback about a wrong link, an outdated procedure or instructions that were hard
              to follow. Include the page name so it can be found quickly.
            </p>
            <Link
              to="/feedback"
              className="mt-3 inline-flex rounded-full bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground"
            >
              Send feedback
            </Link>
          </section>

          <section className="rounded-2xl border border-border bg-secondary/40 p-5">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">
              Quick links
            </p>
            <ul className="mt-2.5 grid gap-1.5">
              {[
                { to: "/how-it-works", label: "How to use Jan Sahayak" },
                { to: "/services", label: "Explore services" },
                { to: "/assistant", label: "Voice assistant" },
                { to: "/writer", label: "Application writer" },
                { to: "/resources", label: "Government resources" },
                { to: "/accessibility", label: "Accessibility statement" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[12.5px] text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}