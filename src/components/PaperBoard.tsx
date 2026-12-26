import { AppLink as Link } from "@/components/AppLink";
import { SpotIllustration, spotForPaper } from "@/components/illustrations/SpotIllustration";
import { paperPath, papers } from "@/lib/papers";

export function PaperBoard() {
  return (
    <div className="illu-card-grid">
      {papers.map((paper) => {
        const spot = spotForPaper(paper.slug);
        return (
          <article className="sheet illu-card" key={paper.slug}>
            {spot ? (
              <div className="illu-card-art">
                <SpotIllustration id={spot} />
              </div>
            ) : null}
            <div className="illu-card-body">
              <p className="paper-id">{paper.id}</p>
              <Link className="entity-name" href={paperPath(paper)}>
                {paper.title}
              </Link>
              <p className="entity-summary">{paper.summary}</p>
              <div className="paper-meta illu-card-meta">
                <span>{paper.status}</span>
                <span>{paper.recordDateLabel}</span>
                <span>{paper.domain}</span>
              </div>
              <div className="inline-links">
                {paper.links.map((link) => (
                  <a key={link.href} href={link.href} rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
