import { createFileRoute, notFound } from "@tanstack/react-router";
import { EntityDetail } from "@/components/EntityDetail";
import { getEntity } from "@/lib/entities";

export const Route = createFileRoute("/operating/$slug")({
  loader: ({ params }) => {
    const entity = getEntity(params.slug);
    if (!entity || entity.group !== "operating") {
      throw notFound();
    }
    return { entity };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.entity.name} · Wade's Inc.`
          : "Operating · Wade's Inc.",
      },
      ...(loaderData
        ? [{ name: "description", content: loaderData.entity.summary }]
        : []),
    ],
  }),
  component: OperatingDetailPage,
});

function OperatingDetailPage() {
  const { entity } = Route.useLoaderData();
  return (
    <EntityDetail
      entity={entity}
      backHref="/operating"
      backLabel="Back to operating"
      crumbLabel="Operating"
    />
  );
}
