import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardList,
  FileText,
  Lock,
  Mic,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import HowItWorksSteps from "@/components/home/HowItWorksSteps";

export const Route = createFileRoute("/_site/how-it-works")({
  head: () => ({
    meta: [
      { title: "How to use Jan Sahayak" },
      {
        name: "description",
        content:
          "A simple guide to every part of Jan Sahayak: choosing a language, finding a service, speaking to the assistant, writing an application, submitting and tracking a complaint.",
      },
    ],
  }),
  component: HowItWorksPage,
});

const guides = [
  {
    icon: Smartphone,
    title: "Getting started",
    steps: [
      "Open Jan Sahayak in any browser — no app install and no registration needed.",
      "Pick your language from the globe selector in the top bar: English, हिन्दी or Hinglish.",
      "Use the large microphone button if you prefer speaking over typing.",
      "Tap the moon or sun icon if you want a dark or light screen.",
    ],
  },
  {
    icon: Search,
    title: "Finding a government service",
    steps: [
      "Open Explore Services and type the problem the way you would say it out loud.",
      "The category that matches is shown first with a 'Best match' label.",
      "Open a category to see the department, documents, eligibility and procedure.",
      "Use the official resources page when you want to search across all portals.",
    ],
  },
  {
    icon: Mic,
    title: "Using the voice assistant",
    steps: [
      "Press the microphone and speak naturally — mixed Hindi and English is fine.",
      "Your words appear as editable text; correct anything the recogniser got wrong.",
      "The assistant asks only the follow-up it needs, usually your city or district.",
      "The detected service appears beside the conversation with the official channel.",
    ],
  },
  {
    icon: FileText,
    title: "Creating a formal application",
    steps: [
      "Open the Application Writer and describe the problem by voice or text.",
      "Add your name, address and district so the draft is complete.",
      "Choose formal Hindi or formal English as the final language.",
      "Review every line, edit if needed, then copy, print, download a PDF or save it.",
    ],
  },
  {
    icon: Send,
    title: "Submitting a complaint",
    steps: [
      "Use Complaint Help to prepare the details and choose the category.",
      "Open the official portal for that department — Jan Sahayak does not submit for you.",
      "Complete the form on the government portal and submit it there.",
      "Enter the reference number it gives you so you have a record.",
    ],
  },
  {
    icon: ClipboardList,
    title: "Tracking a complaint",
    steps: [
      "Keep the reference or acknowledgement number safe — it is your only proof.",
      "Most departmental portals have a status enquiry page; use the number there.",
      "If the portal offers no tracking, visit the office and quote the number in writing.",
      "Jan Sahayak never invents a status. If it cannot reach the official system, it will say so.",
    ],
  },
];

function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How to use Jan Sahayak"
        title="Everything explained in plain words."
        description="Six short guides covering every part of the platform. Read the one you need, or start with the assistant and learn as you go."
      />

      <HowItWorksSteps />

      <div className="container-page grid gap-4 pb-16 sm:grid-cols-2">
        {guides.map((g) => {
          const Icon = g.icon;
          return (
            <section key={g.title} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/8 text-primary dark:bg-primary/15">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-[15.5px] font-semibold text-foreground">{g.title}</h2>
              </div>
              <ol className="mt-3.5 grid gap-2.5">
                {g.steps.map((s, i) => (
                  <li key={s} className="flex gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-secondary text-[10.5px] font-bold text-muted-foreground">
                      {i + 1}
                    </span>
                    <span className="text-[13px] leading-relaxed text-muted-foreground">{s}</span>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>

      <div className="container-page pb-16">
        <section className="rounded-3xl border border-border bg-secondary/40 p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[hsl(var(--india-green))]/12 text-[hsl(var(--india-green))]">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-[18px] font-semibold text-foreground">Privacy and security</h2>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="text-[13.5px] font-semibold text-foreground">What we collect</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                Only what you type: your problem, and optionally your name, address, district and
                contact number so the application is complete. Nothing is required to browse.
              </p>
            </div>
            <div>
              <h3 className="text-[13.5px] font-semibold text-foreground">How voice is handled</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                Speech is converted to text by your own browser. Jan Sahayak does not record or store
                audio, and no recording is uploaded anywhere.
              </p>
            </div>
            <div>
              <h3 className="text-[13.5px] font-semibold text-foreground">What we never ask for</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                OTPs, passwords, Aadhaar numbers, bank account or card details. If anyone asks you for
                these in the name of Jan Sahayak, it is not us.
              </p>
            </div>
            <div>
              <h3 className="text-[13.5px] font-semibold text-foreground">Your control</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                Signed-in citizens can delete every saved application, complaint draft and
                conversation from the dashboard at any time.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/assistant"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Start with the assistant
            </Link>
            <Link
              to="/legal/privacy"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-[12.5px] font-semibold text-foreground hover:bg-secondary"
            >
              Read the privacy policy
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}