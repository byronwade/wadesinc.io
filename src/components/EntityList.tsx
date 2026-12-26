"use client";

import { AppLink as Link } from "@/components/AppLink";
import type { MouseEvent } from "react";
import {
  SpotIllustration,
  spotForEntity,
} from "@/components/illustrations/SpotIllustration";
import { entityPath, type Entity } from "@/lib/entities";

type EntityListProps = {
  entities: Entity[];
  expandable?: boolean;
};

function stopToggle(event: MouseEvent<HTMLAnchorElement>) {
  event.stopPropagation();
}

export function EntityList({ entities, expandable = false }: EntityListProps) {
  return (
    <div className="illu-card-grid">
      {entities.map((entity) => {
        const spot = spotForEntity(entity.slug);
        return expandable ? (
          <details className="sheet illu-card entity" key={entity.slug}>
            <summary>
              {spot ? (
                <div className="illu-card-art">
                  <SpotIllustration id={spot} />
                </div>
              ) : null}
              <div className="illu-card-body">
                <div className="entity-name">{entity.name}</div>
                <div className="entity-role">{entity.kicker}</div>
                <p className="entity-summary">{entity.summary}</p>
                <div className="inline-links">
                  {entity.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      rel="noreferrer"
                      onClick={stopToggle}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <div className="entity-status">
                  {entity.status}
                  <span className="inspector-cue" />
                </div>
              </div>
            </summary>
            <div className="inspector">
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
                <p className="note">
                  <Link href={entityPath(entity)}>Read the project notes</Link>
                </p>
              </div>
            </div>
          </details>
        ) : (
          <article className="sheet illu-card entity" key={entity.slug}>
            {spot ? (
              <div className="illu-card-art">
                <SpotIllustration id={spot} />
              </div>
            ) : null}
            <div className="illu-card-body">
              <Link className="entity-name" href={entityPath(entity)}>
                {entity.name}
              </Link>
              <div className="entity-role">{entity.kicker}</div>
              <p className="entity-summary">{entity.summary}</p>
              <div className="inline-links">
                {entity.links.map((link) => (
                  <a key={link.href} href={link.href} rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="entity-status">{entity.status}</div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
