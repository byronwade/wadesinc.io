import { createFileRoute } from "@tanstack/react-router";
import { AppLink as Link } from "@/components/AppLink";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { LeaksCard } from "@/components/illustrations/LeaksCard";
import { RecipeCompare } from "@/components/illustrations/RecipeCompare";
import { EntityList } from "@/components/EntityList";
import { PaperBoard } from "@/components/PaperBoard";
import { engineering, operating, research } from "@/lib/entities";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <section className="hero hero-home">
        <div className="hero-art">
          <HeroIllustration />
          <p className="hero-art-note">
            Physical infrastructure, local-first media history, and checkable AI
            actions. Subfield remains an untested development preview.
          </p>
        </div>
        <div className="page-inner hero-home-copy">
          <div className="hero-copy">
            <h1>W is for Wade&apos;s</h1>
            <p className="lede">
              A California corporation, doing business as Wade&apos;s Plumbing
              &amp; Septic. This site records the operating work and publishes
              the applied research as full papers, with public source, live
              sites, licenses, and current status.
            </p>
            <div className="hero-actions">
              <Link className="commit" href="/papers">
                Read the papers
              </Link>
              <Link className="quiet" href="/letter">
                Read the letter
              </Link>
            </div>
          </div>
          <figure className="hero-figure sheet">
            <RecipeCompare />
            <figcaption>
              Recorded Dits comparison: 98-byte instruction beside
              500,000,000,000 changed media bytes. The receiver already held
              the source.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Research papers</h2>
              <p className="section-copy">
                Four public records. Each paper keeps the status, measurements,
                and limits of its source. Design is not reported as a result.
              </p>
            </div>
            <Link className="text-link" href="/papers">
              All papers
            </Link>
          </div>
          <PaperBoard />
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Applied research and engineering</h2>
              <p className="section-copy">
                Public projects with a live site or repository, a license where
                one is published, and the status the project itself uses.
              </p>
            </div>
            <Link className="text-link" href="/research">
              Research
            </Link>
          </div>
          <EntityList entities={research} expandable />
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Operating businesses</h2>
              <p className="section-copy">
                The trade work of Wade&apos;s Inc., and the field-service
                software Byron Wade founded from inside that work.
              </p>
            </div>
            <Link className="text-link" href="/operating">
              Operating
            </Link>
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
              <h2>How the work fits together</h2>
            </div>
          </div>
          <p className="section-copy">
            Field work in plumbing and septic is where the hard infrastructure
            and shop-operating problems show up. That work sits behind Subfield
            and Thorbis. Building media and software workflows in the open is
            the path behind Dits and Producer. The grouping on this site is a
            public map of that work under Wade&apos;s Inc.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="page-inner">
          <div className="section-head">
            <div>
              <h2>Other public engineering</h2>
              <p className="section-copy">
                Additional public repositories with substantial systems or
                developer-tool work. They are listed as engineering projects.
              </p>
            </div>
          </div>
          <EntityList entities={engineering} expandable />
        </div>
      </section>
    </>
  );
}
