import { createFileRoute } from "@tanstack/react-router";
import { AppLink as Link } from "@/components/AppLink";
import { EntityList } from "@/components/EntityList";
import { PaperBoard } from "@/components/PaperBoard";
import { Section } from "@/components/Section";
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
        <div className="page-inner split">
          <div className="rail">
            <p className="rail-index">Index</p>
            <p className="rail-label">Research</p>
          </div>
          <div>
            <h1 className="page-title">Applied research</h1>
            <p className="lede">
              Each project below has a technical thesis, a live URL or public
              repository, a license where one is published, and the maturity
              label the project itself uses. The full papers sit beside those
              projects.
            </p>
          </div>
        </div>
      </section>

      <Section index="01" label="Papers">
        <p className="section-copy">
          Filter by status or domain on the papers index. Each paper is a
          standalone record.
        </p>
        <PaperBoard />
        <p className="note">
          <Link className="text-link" href="/papers">
            Papers index
          </Link>
        </p>
      </Section>

      <Section index="02" label="Programs">
        <p className="section-copy">
          Dits, Producer, and Subfield. Public status comes from the projects
          themselves.
        </p>
        <EntityList entities={research} expandable />
      </Section>

      <Section index="03" label="Engineering">
        <p className="section-copy">
          Additional public repositories with substantial systems or
          developer-tool work.
        </p>
        <EntityList entities={engineering} expandable />
      </Section>
    </>
  );
}
