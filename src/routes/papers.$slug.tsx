import { createFileRoute, notFound } from "@tanstack/react-router";
import { PaperReader } from "@/components/PaperReader";
import { getPaper } from "@/lib/papers";

export const Route = createFileRoute("/papers/$slug")({
  loader: ({ params }) => {
    const paper = getPaper(params.slug);
    if (!paper) {
      throw notFound();
    }
    return { paper };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.paper.shortTitle} · Wade's Inc.`
          : "Papers · Wade's Inc.",
      },
      ...(loaderData
        ? [{ name: "description", content: loaderData.paper.summary }]
        : []),
    ],
  }),
  component: PaperPage,
});

function PaperPage() {
  const { paper } = Route.useLoaderData();
  return <PaperReader paper={paper} />;
}
