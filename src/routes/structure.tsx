import { createFileRoute } from "@tanstack/react-router";
import { AppLink as Link } from "@/components/AppLink";
import { EntityList } from "@/components/EntityList";
import { RelatedChannel } from "@/components/RelatedChannel";
import { Section } from "@/components/Section";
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
        <div className="page-inner split">
          <div className="rail">
            <p className="rail-index">Ledger</p>
            <p className="rail-label">Structure</p>
          </div>
          <div>
            <h1 className="page-title">How the work is organized</h1>
            <p className="lede">
              Wade&apos;s Inc. is a California corporation. Wade&apos;s Plumbing
              &amp; Septic is its trade name. The rows below group operating
              work and applied research so the public record is easy to read.
              Each name keeps its own site, and public source is linked where it
              exists.
            </p>
          </div>
        </div>
      </section>

      <Section index="01" label="Map">
        <p className="section-copy">
          How the California corporation connects operating brands and applied
          research programs. This is a public map, not a filing of corporate
          subsidiaries.
        </p>
        <div className="ledger">
          <article className="ledger-row">
            <div className="ledger-main">
              <p className="ledger-kicker">Corporation</p>
              <span className="ledger-title">Wade&apos;s Inc.</span>
              <p className="ledger-summary">
                California corporation. Owner and manager: Byron Wade.
              </p>
            </div>
            <div className="ledger-aside">
              <span>Holding and operating</span>
            </div>
          </article>
          <article className="ledger-row">
            <div className="ledger-main">
              <p className="ledger-kicker">Trade DBA</p>
              <Link
                className="ledger-title"
                href="/operating/wades-plumbing-and-septic"
              >
                Wade&apos;s Plumbing &amp; Septic
              </Link>
            </div>
            <div className="ledger-aside">
              <span>Operating</span>
            </div>
          </article>
          <article className="ledger-row">
            <div className="ledger-main">
              <p className="ledger-kicker">Field-service software</p>
              <Link className="ledger-title" href="/operating/thorbis">
                Thorbis
              </Link>
            </div>
            <div className="ledger-aside">
              <span>Operating</span>
            </div>
          </article>
          <article className="ledger-row">
            <div className="ledger-main">
              <p className="ledger-kicker">Version control for large assets</p>
              <Link className="ledger-title" href="/research/dits">
                Dits
              </Link>
            </div>
            <div className="ledger-aside">
              <span>Research · Alpha</span>
            </div>
          </article>
          <article className="ledger-row">
            <div className="ledger-main">
              <p className="ledger-kicker">Live production and filmmaking</p>
              <Link className="ledger-title" href="/research/producer">
                Producer
              </Link>
            </div>
            <div className="ledger-aside">
              <span>Research · Public GPL-2.0</span>
            </div>
          </article>
          <article className="ledger-row">
            <div className="ledger-main">
              <p className="ledger-kicker">Onsite wastewater retrofit</p>
              <Link className="ledger-title" href="/research/subfield">
                Subfield
              </Link>
            </div>
            <div className="ledger-aside">
              <span>Research · Preview</span>
            </div>
          </article>
        </div>
      </Section>

      <Section index="02" label="Operating">
        <EntityList entities={operating} />
        <RelatedChannel />
      </Section>

      <Section index="03" label="Research">
        <EntityList entities={research} />
        <p className="note">
          Full papers for Dits, Producer, and Subfield are published on the{" "}
          <Link className="text-link" href="/papers">
            papers index
          </Link>
          .
        </p>
      </Section>

      <Section index="04" label="Engineering">
        <EntityList entities={engineering} />
        <p className="note">
          Wade&apos;s Inc. is the corporation. Wade&apos;s Plumbing &amp; Septic
          is the trade DBA. Thorbis was founded by Byron Wade. Dits, Producer,
          and Subfield are applied research and engineering projects with their
          own public status.
        </p>
        <p className="note">
          Also from Wade&apos;s: Wade&apos;s Originals is a cottage-food cookie
          business. It is named here so the public map is complete. The public
          site was not live when this page was prepared, so it is listed without
          a link.
        </p>
      </Section>
    </>
  );
}
