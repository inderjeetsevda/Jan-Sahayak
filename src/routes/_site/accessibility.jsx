import { createFileRoute } from "@tanstack/react-router";
import { Accessibility, Keyboard, Languages, Monitor, Volume2 } from "lucide-react";
import PageHero from "@/components/PageHero";

export const Route = createFileRoute("/_site/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility Statement — Jan Sahayak" },
      {
        name: "description",
        content:
          "How Jan Sahayak supports keyboard navigation, screen readers, scalable text, voice interaction and accessible contrast.",
      },
    ],
  }),
  component: AccessibilityPage,
});

const commitments = [
  {
    icon: Keyboard,
    title: "Keyboard and screen reader support",
    body: "Every control is reachable by keyboard with a visible focus outline. Sections use real headings, lists and form labels so a screen reader can announce the structure. The assistant conversation is announced as it updates.",
  },
  {
    icon: Monitor,
    title: "Readable at any size",
    body: "Text scales with browser zoom without clipping, and the layout reflows down to small phone widths. Touch targets are at least 44 pixels so they can be tapped confidently.",
  },
  {
    icon: Volume2,
    title: "Voice-first by design",
    body: "Speaking is a first-class way to use the platform, not an add-on. Responses can be read aloud, and every voice feature has an equivalent text path for people who cannot or prefer not to speak.",
  },
  {
    icon: Languages,
    title: "Plain language and multiple languages",
    body: "We avoid bureaucratic vocabulary. The interface is available in English, Hindi and Hinglish, and applications can be produced in formal Hindi or formal English.",
  },
  {
    icon: Accessibility,
    title: "Contrast and motion",
    body: "Text and controls meet WCAG AA contrast in both light and dark themes. Animations are subtle, and they switch off automatically when your device requests reduced motion.",
  },
];

function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Accessibility"
        title="Built for citizens who are often left out of digital services."
        description="A civic platform that only works for confident smartphone users has failed the people who need it most. These are the standards we hold ourselves to."
      />

      <div className="container-page grid gap-4 py-10 sm:grid-cols-2">
        {commitments.map((c) => {
          const Icon = c.icon;
          return (
            <section key={c.title} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/8 text-primary dark:bg-primary/15">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-[15.5px] font-semibold text-foreground">{c.title}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{c.body}</p>
            </section>
          );
        })}
      </div>

      <div className="container-page pb-16">
        <section className="rounded-2xl border border-border bg-secondary/40 p-6">
          <h2 className="text-[16px] font-semibold text-foreground">Known limitations</h2>
          <ul className="mt-3 grid gap-2 text-[13px] leading-relaxed text-muted-foreground">
            <li>
              Voice input depends on the browser. Where speech recognition is unavailable, the platform
              says so and offers typing instead.
            </li>
            <li>
              Recognised speech can contain errors, especially for regional accents and mixed
              languages. The transcript is always shown and editable before it is used.
            </li>
            <li>
              Government portals linked from this platform have their own accessibility standards,
              which we cannot control.
            </li>
          </ul>
          <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
            If any part of Jan Sahayak is difficult for you to use, please tell us through the feedback
            form and describe the barrier. That report directly shapes the next improvement.
          </p>
        </section>
      </div>
    </>
  );
}