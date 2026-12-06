import { createFileRoute } from "@tanstack/react-router";
import ApplicationWriter from "@/components/writer/ApplicationWriter";

export const Route = createFileRoute("/_site/writer")({
  validateSearch: (search) => ({
    q: typeof search.q === "string" ? search.q : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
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
  const { q, category } = Route.useSearch();
  return <ApplicationWriter initialProblem={q || ""} initialCategory={category || ""} />;
}
