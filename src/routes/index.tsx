import { createFileRoute } from "@tanstack/react-router";
import { AppLink as Link } from "@/components/AppLink";
import { EntityList } from "@/components/EntityList";
import { PaperBoard } from "@/components/PaperBoard";
import { Section } from "@/components/Section";
import { RelatedChannel } from "@/components/RelatedChannel";
import { engineering, operating, research } from "@/lib/entities";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <section className="hero hero-home">
        <div className="page-inner split">
          <div className="rail">
            <p className="rail-index">01</p>
            <p className="rail-label">Introduction</p>
          </div>
          <div className="hero-copy">
            <h1>Wade&apos;s Inc.</h1>
            <p className="lede">
              A California holding and operating company. Plumbing operations,
              contractor software, and open technical research, built from the
              trade up.
            </p>
            <div className="hero-actions">
              <Link className="text-link" href="/papers">
                Research papers
              </Link>
              <Link className="text-link" href="/letter">
                Letter from the owner
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Section index="02" label="Papers">
        <p className="section-copy">
          Four public records. Each paper keeps the status, measurements, and
          limits of its source. Design is not reported as a result.
        </p>
        <PaperBoard />
        <p className="note">
          <Link className="text-link" href="/papers">
            All papers
          </Link>
        </p>
      </Section>

      <Section index="03" label="Research">
        <p className="section-copy">
          Public projects with a live site or repository, a license where one is
          published, and the status the project itself uses.
        </p>
        <EntityList entities={research} expandable />
        <p className="note">
          <Link className="text-link" href="/research">
            Research index
          </Link>
        </p>
      </Section>

      <Section index="04" label="Operating">
        <p className="section-copy">
          The trade work of Wade&apos;s Inc., and the field-service software
          Byron Wade founded from inside that work.
        </p>
        <EntityList entities={operating} />
        <RelatedChannel />
        <p className="note">
          <Link className="text-link" href="/operating">
            Operating businesses
          </Link>
        </p>
      </Section>

      <Section index="05" label="Map">
        <p className="section-copy">
          Field work in plumbing and septic is where the hard infrastructure and
          shop-operating problems show up. That work sits behind Subfield and
          Thorbis. Building media and software workflows in the open is the path
          behind Dits and Producer. The grouping on this site is a public map of
          that work under Wade&apos;s Inc.
        </p>
        <p className="note">
          <Link className="text-link" href="/structure">
            How the work is organized
          </Link>
        </p>
      </Section>

      <Section index="06" label="Engineering">
        <p className="section-copy">
          Additional public repositories with substantial systems or
          developer-tool work. They are listed as engineering projects.
        </p>
        <EntityList entities={engineering} expandable />
      </Section>
    </>
  );
}
