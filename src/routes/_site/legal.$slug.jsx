import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/PageHero";

const DOCS = {
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro:
      "Jan Sahayak collects as little as possible. This page explains what is stored, why, and how you remove it.",
    sections: [
      {
        h: "What we collect",
        p: "Only what you choose to enter: your problem description, and optionally your name, address, district and contact number so an application is complete. Browsing the service directory requires no information at all.",
      },
      {
        h: "Voice and microphone",
        p: "Speech is converted to text by your own browser's speech recognition. Jan Sahayak does not record audio, does not upload audio, and does not store recordings. Only the recognised text, which you can edit, is used.",
      },
      {
        h: "What we never ask for",
        p: "OTPs, passwords, Aadhaar numbers, bank account numbers, card details or identity documents. If anyone requests these in the name of Jan Sahayak, it is not us. Please report it through the feedback form.",
      },
      {
        h: "How your information is used",
        p: "To prepare the application or complaint guidance you asked for, and — only if you are signed in and choose to save — to keep it in your dashboard. We do not sell data and we do not share it with advertisers.",
      },
      {
        h: "Deleting your data",
        p: "Signed-in citizens can delete every saved application, complaint draft and conversation from the dashboard, individually or all at once. Deletion is immediate and permanent.",
      },
      {
        h: "Third-party portals",
        p: "When you open an official government portal, that portal's own privacy policy applies. Jan Sahayak has no access to what you submit there.",
      },
    ],
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms and Conditions",
    intro:
      "By using Jan Sahayak you accept these terms. They exist to keep expectations honest on both sides.",
    sections: [
      {
        h: "An independent platform",
        p: "Jan Sahayak is an independent civic assistance platform. It is not a government department, is not affiliated with one, and does not represent any authority.",
      },
      {
        h: "Guidance, not legal advice",
        p: "Everything on this platform is general civic guidance. It is not legal advice, and it does not replace the instructions published by the responsible department.",
      },
      {
        h: "AI-generated content",
        p: "Applications and replies may be produced with the help of an AI system. They can contain mistakes. You are responsible for reviewing and correcting any document before you submit it.",
      },
      {
        h: "No guarantee of outcome",
        p: "Jan Sahayak does not guarantee that a complaint will be accepted, acted upon or resolved, and does not promise any timeline. Those decisions belong to the responsible authority.",
      },
      {
        h: "Acceptable use",
        p: "Do not use the platform to submit false information, to impersonate another person, or to attempt to disrupt the service. Applications you generate must describe facts that actually happened.",
      },
      {
        h: "Changes",
        p: "The service directory and these terms may be updated as information is reviewed. Continued use after a change means you accept the updated terms.",
      },
    ],
  },
  disclaimer: {
    eyebrow: "Legal",
    title: "Disclaimer",
    intro:
      "Jan Sahayak is an independent civic assistance platform. It is not an official government website.",
    sections: [
      {
        h: "No official status",
        p: "Jan Sahayak is not affiliated with, endorsed by or operated by any government body. No government emblem, seal or official branding is used anywhere on this platform.",
      },
      {
        h: "Official links",
        p: "Links in the directory point to government domains, name the responsible department and carry a review date. Even so, a portal's content, fees and procedures can change without notice. The official portal always overrides anything stated here.",
      },
      {
        h: "Complaint registration",
        p: "Clicking a government link does not register a complaint. A complaint is registered only when the official portal or office issues you a reference number. Jan Sahayak does not submit complaints unless an authorised integration is configured, and none is configured today.",
      },
      {
        h: "Complaint status",
        p: "Jan Sahayak never invents a complaint status or reference number. Where no authorised interface exists, you are directed to the official tracking channel instead.",
      },
      {
        h: "Emergency situations",
        p: "This platform is not an emergency service. For immediate danger to life or safety, call 112.",
      },
    ],
  },
};

export const Route = createFileRoute("/_site/legal/$slug")({
  head: ({ params }) => {
    const doc = DOCS[params.slug];
    return {
      meta: [
        { title: `${doc ? doc.title : "Legal"} — Jan Sahayak` },
        {
          name: "description",
          content: doc ? doc.intro : "Legal information for Jan Sahayak.",
        },
      ],
    };
  },
  component: LegalPage,
});

function LegalPage() {
  const { slug } = Route.useParams();
  const doc = DOCS[slug];

  if (!doc) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Page not found</h1>
        <p className="mt-2 text-[14px] text-muted-foreground">
          This legal page does not exist.{" "}
          <Link to="/legal/privacy" className="font-semibold text-primary underline-offset-2 hover:underline">
            Read the privacy policy
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <>
      <PageHero eyebrow={doc.eyebrow} title={doc.title} description={doc.intro} />

      <div className="container-page max-w-3xl py-10">
        <div className="space-y-7">
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-[16px] font-semibold text-foreground">{s.h}</h2>
              <p className="mt-1.5 text-[13.5px] leading-[1.8] text-muted-foreground">{s.p}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-secondary/40 p-5 text-[12.5px] leading-relaxed text-muted-foreground">
          <p className="font-semibold text-foreground">
            Jan Sahayak is an independent civic assistance platform. It is not an official government
            website.
          </p>
          <p className="mt-1.5">
            Questions about this page can be sent through the{" "}
            <Link to="/feedback" className="font-semibold text-primary underline-offset-2 hover:underline">
              feedback form
            </Link>
            .
          </p>
        </div>

        <nav className="mt-6 flex flex-wrap gap-2">
          {Object.entries(DOCS).map(([key, value]) => (
            <Link
              key={key}
              to="/legal/$slug"
              params={{ slug: key }}
              className={`rounded-full border px-3 py-1.5 text-[12px] font-medium ${
                key === slug
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {value.title}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}