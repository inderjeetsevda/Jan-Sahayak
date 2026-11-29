const steps = [
  {
    n: "01",
    title: "Tell us your problem",
    body: "Speak or type in Hindi, English or Hinglish. No form, no jargon, no need to know the department name.",
  },
  {
    n: "02",
    title: "The assistant understands",
    body: "Jan Sahayak works out what you actually need and asks only the follow-up questions that matter.",
  },
  {
    n: "03",
    title: "Get the service and the application",
    body: "See the responsible department, documents required, and a formal application you can review and edit.",
  },
  {
    n: "04",
    title: "Proceed through the official channel",
    body: "Follow the steps to the government portal or office, and keep the reference number you receive.",
  },
];

export default function HowItWorksSteps() {
  return (
    <section className="container-page py-16 sm:py-20" aria-labelledby="how-heading">
      <div className="max-w-2xl">
        <p className="eyebrow">How Jan Sahayak helps</p>
        <h2 id="how-heading" className="mt-2 text-3xl font-bold sm:text-[34px]">
          Four steps from problem to action.
        </h2>
      </div>

      <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.n} className="bg-card p-6">
            <span className="font-display text-[13px] font-bold tracking-[0.14em] text-accent">
              {step.n}
            </span>
            <h3 className="mt-3 text-[15.5px] font-semibold leading-snug text-foreground">
              {step.title}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}