import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mic } from "lucide-react";
import HeroSection from "@/components/home/HeroSection";
import CategoryStrip from "@/components/home/CategoryStrip";
import FacilityGrid from "@/components/home/FacilityGrid";
import HowItWorksSteps from "@/components/home/HowItWorksSteps";
import WhyChoose from "@/components/home/WhyChoose";
import TrustPanel from "@/components/home/TrustPanel";
import EmergencyBand from "@/components/home/EmergencyBand";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Jan Sahayak — Government Services, Made Simple for Everyone" },
      {
        name: "description",
        content:
          "Explain your problem in your own language. Jan Sahayak finds the right government service, prepares a formal application and guides you to the official complaint channel.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryStrip />
      <FacilityGrid />
      <HowItWorksSteps />
      <WhyChoose />
      <TrustPanel />
      <EmergencyBand />

      <section className="container-page pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(60% 90% at 15% 0%, rgba(245,146,30,.35) 0%, rgba(245,146,30,0) 60%), radial-gradient(50% 80% at 90% 100%, rgba(20,140,90,.28) 0%, rgba(20,140,90,0) 65%)",
            }}
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-primary-foreground sm:text-4xl">
              You don&apos;t need to understand government procedures.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-primary-foreground/75">
              You only need to explain your problem. Jan Sahayak helps you understand what to do
              next.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/assistant"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.02] sm:w-auto"
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
                Talk to Jan Sahayak
              </Link>
              <Link
                to="/writer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 sm:w-auto"
              >
                Write an application
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}