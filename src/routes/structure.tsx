import { createFileRoute } from "@tanstack/react-router";
import { AppLink as Link } from "@/components/AppLink";
import { EntityList } from "@/components/EntityList";
import { EcosystemMap } from "@/components/illustrations/EcosystemMap";
import { LeaksCard } from "@/components/illustrations/LeaksCard";
import { engineering, operating, research } from "@/lib/entities";

export const Route = createFileRoute("/structure")({
  head: () => ({
    meta: [
      { title: "Structure · Wade's Inc." },
      {
        name: "description",
        content:
          "How the operating businesses and applied research of Wade's Inc. fit together, with public links and current status.",
      },
    ],
  }),
  component: StructurePage,
});

function StructurePage() {
  return (
    <>
      <section className="hero">
        <div className="page-inner">
          <h1 className="page-title">How the work is organized</h1>
          <p className="lede">
            Wade&apos;s Inc. is a California corporation. Wade&apos;s Plumbing
            &amp; Septic is its trade name. The rows below group operating work
            and applied research so the public record is easy to read. Each
            name keeps its own site, and public source is linked where it
            exists.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Public ecosystem map</h2>
              <p className="section-copy">
                How the California corporation connects operating brands and
                applied research programs. This is a public map, not a filing
                of corporate subsidiaries.
              </p>
            </div>
          </div>
          <EcosystemMap />
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Operating businesses</h2>
            </div>
          </div>
          <EntityList entities={operating} />
          <div className="illu-card-grid illu-card-grid-follow">
            <LeaksCard />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Applied research and engineering</h2>
            </div>
          </div>
          <EntityList entities={research} />
          <p className="note">
            Full papers for Dits, Producer, and Subfield are published on the{" "}
            <Link className="text-link" href="/papers">
              papers index
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Other public engineering</h2>
            </div>
          </div>
          <EntityList entities={engineering} />
          <p className="note">
            Wade&apos;s Inc. is the corporation. Wade&apos;s Plumbing &amp;
            Septic is the trade DBA. Thorbis was founded by Byron Wade. Dits,
            Producer, and Subfield are applied research and engineering
            projects with their own public status.
          </p>
          <p className="note">
            Also from Wade&apos;s: Wade&apos;s Originals is a cottage-food
            cookie business. It is named here so the public map is complete.
            The public site was not live when this page was prepared, so it is
            listed without a link.
          </p>
        </div>
      </section>
    </>
  );
}
