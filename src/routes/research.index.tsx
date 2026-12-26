import { createFileRoute } from "@tanstack/react-router";
import { AppLink as Link } from "@/components/AppLink";
import { EntityList } from "@/components/EntityList";
import { PaperBoard } from "@/components/PaperBoard";
import { engineering, research } from "@/lib/entities";

export const Route = createFileRoute("/research/")({
  head: () => ({
    meta: [
      { title: "Research · Wade's Inc." },
      {
        name: "description",
        content:
          "Applied research and public engineering from Wade's Inc., with full papers, repositories, licenses, live sites, and current status.",
      },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <>
      <section className="hero">
        <div className="page-inner">
          <h1 className="page-title">Proof, kept in public</h1>
          <p className="lede">
            Each project below has a technical thesis, a live URL or public
            repository, a license where one is published, and the maturity
            label the project itself uses. The full papers sit beside those
            projects.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Research papers</h2>
              <p className="section-copy">
                Filter by status or domain on the papers index. Each paper is a
                standalone record.
              </p>
            </div>
            <Link className="text-link" href="/papers">
              Papers index
            </Link>
          </div>
          <PaperBoard />
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Dits, Producer, and Subfield</h2>
            </div>
          </div>
          <EntityList entities={research} expandable />
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Other public engineering</h2>
            </div>
          </div>
          <EntityList entities={engineering} expandable />
        </div>
      </section>
    </>
  );
}
