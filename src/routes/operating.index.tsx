import { createFileRoute } from "@tanstack/react-router";
import { EntityList } from "@/components/EntityList";
import { RelatedChannel } from "@/components/RelatedChannel";
import { operating } from "@/lib/entities";

export const Route = createFileRoute("/operating/")({
  head: () => ({
    meta: [
      { title: "Operating · Wade's Inc." },
      {
        name: "description",
        content:
          "Wade's Plumbing & Septic, the trade DBA of Wade's Inc., and Thorbis, field-service software founded by Byron Wade.",
      },
    ],
  }),
  component: OperatingPage,
});

function OperatingPage() {
  return (
    <>
      <section className="hero">
        <div className="page-inner split">
          <div className="rail">
            <p className="rail-index">Index</p>
            <p className="rail-label">Operating</p>
          </div>
          <div>
            <h1 className="page-title">Operating businesses</h1>
            <p className="lede">
              Wade&apos;s Plumbing &amp; Septic is the trade name of Wade&apos;s
              Inc. Thorbis is field-service operating software founded by Byron
              Wade from inside the trade.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-flush">
        <div className="page-inner split">
          <div className="rail" aria-hidden="true" />
          <div>
            <EntityList entities={operating} />
            <RelatedChannel />
          </div>
        </div>
      </section>
    </>
  );
}
