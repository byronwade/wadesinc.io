import { createFileRoute, notFound } from "@tanstack/react-router";
import { EntityDetail } from "@/components/EntityDetail";
import { getEntity } from "@/lib/entities";

export const Route = createFileRoute("/research/$slug")({
  loader: ({ params }) => {
    const entity = getEntity(params.slug);
    if (!entity || (entity.group !== "research" && entity.group !== "engineering")) {
      throw notFound();
    }
    return { entity };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.entity.name} · Wade's Inc.`
          : "Research · Wade's Inc.",
      },
      ...(loaderData
        ? [{ name: "description", content: loaderData.entity.summary }]
        : []),
    ],
  }),
  component: ResearchDetailPage,
});

function ResearchDetailPage() {
  const { entity } = Route.useLoaderData();
  return (
    <EntityDetail
      entity={entity}
      backHref="/research"
      backLabel="Back to research"
      crumbLabel="Research"
    />
  );
}
