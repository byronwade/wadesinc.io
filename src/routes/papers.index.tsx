import { createFileRoute } from "@tanstack/react-router";
import { PaperIndex } from "@/components/PaperIndex";

export const Route = createFileRoute("/papers/")({
  head: () => ({
    meta: [
      { title: "Papers · Wade's Inc." },
      {
        name: "description",
        content:
          "Full research papers and status notes from Wade's Inc., with public sources, recorded evidence, and stated limits.",
      },
    ],
  }),
  component: PapersPage,
});

function PapersPage() {
  return (
    <>
      <section className="hero">
        <div className="page-inner">
          <h1 className="page-title">Research papers</h1>
          <p className="lede">
            Four public records. Each paper keeps the status, measurements, and
            limits of its source. Design is not reported as a result.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="page-inner">
          <PaperIndex />
        </div>
      </section>
    </>
  );
}
