import { createFileRoute } from "@tanstack/react-router";
import ApplicationWriter from "@/components/writer/ApplicationWriter";

export const Route = createFileRoute("/_site/writer")({
  validateSearch: (search) => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "AI Application Writer — Jan Sahayak" },
      {
        name: "description",
        content:
          "Describe your problem by voice or text and get a properly formatted formal application in Hindi or English, ready to review, edit, print or download.",
      },
    ],
  }),
  component: WriterRoute,
});

function WriterRoute() {
  const { q } = Route.useSearch();
  return <ApplicationWriter initialProblem={q || ""} />;
}