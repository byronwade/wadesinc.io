import { AppLink as Link } from "@/components/AppLink";
import { paperPath, papersForDomain } from "@/lib/papers";
import type { PaperDomain } from "@/lib/papers/types";
import type { Entity } from "@/lib/entities";
import {
  SpotIllustration,
  spotForEntity,
} from "@/components/illustrations/SpotIllustration";

function domainForEntity(entity: Entity): PaperDomain | null {
  switch (entity.slug) {
    case "dits":
      return "Dits";
    case "producer":
      return "Producer";
    case "subfield":
      return "Subfield";
    default:
      return null;
  }
}

type EntityDetailProps = {
  entity: Entity;
  backHref: string;
  backLabel: string;
};

export function EntityDetail({
  entity,
  backHref,
  backLabel,
}: EntityDetailProps) {
  const domain = domainForEntity(entity);
  const relatedPapers = domain ? papersForDomain(domain) : [];
  const spot = spotForEntity(entity.slug);

  return (
    <article className="detail">
      <div className="measure detail-sheet">
        {spot ? (
          <div className="detail-art">
            <SpotIllustration id={spot} />
          </div>
        ) : null}
        <h1>{entity.name}</h1>
        <p className="detail-role caption">{entity.kicker}</p>
        <p className="detail-status">{entity.status}</p>
        <p className="lede">{entity.summary}</p>
        <div className="inline-links">
          {entity.links.map((link) => (
            <a key={link.href} href={link.href} rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>

        <div className="detail-copy prose">
          <h2>Technical thesis</h2>
          {entity.thesis.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <section className="proof-block">
          <h2>Public record</h2>
          <div className="proof-panel">
            <ul className="proof-list">
              {entity.proof.map((item) => (
                <li key={item.label}>
                  <span className="proof-label">{item.label}</span>
                  {item.href ? (
                    <a href={item.href} rel="noreferrer">
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="limits">
          <h2>Current limits</h2>
          <ul>
            {entity.limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </section>

        {relatedPapers.length > 0 ? (
          <section className="limits">
            <h2>Research papers</h2>
            <ul>
              {relatedPapers.map((paper) => (
                <li key={paper.slug}>
                  <Link href={paperPath(paper)}>{paper.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="note">
          <Link className="text-link" href={backHref}>
            {backLabel}
          </Link>
        </p>
      </div>
    </article>
  );
}
