"use client";

import { AppLink as Link } from "@/components/AppLink";
import type { MouseEvent } from "react";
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
    <div className="ledger">
      {entities.map((entity) =>
        expandable ? (
          <details className="entity" key={entity.slug}>
            <summary>
              <div className="ledger-main">
                <p className="ledger-kicker">{entity.kicker}</p>
                <span className="ledger-title">{entity.name}</span>
                <p className="ledger-summary">{entity.summary}</p>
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
              </div>
              <div className="ledger-aside">
                <span>{entity.status}</span>
                <span className="inspector-cue" />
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
          <article className="ledger-row" key={entity.slug}>
            <div className="ledger-main">
              <p className="ledger-kicker">{entity.kicker}</p>
              <Link className="ledger-title" href={entityPath(entity)}>
                {entity.name}
              </Link>
              <p className="ledger-summary">{entity.summary}</p>
              <div className="inline-links">
                {entity.links.map((link) => (
                  <a key={link.href} href={link.href} rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="ledger-aside">
              <span>{entity.status}</span>
            </div>
          </article>
        ),
      )}
    </div>
  );
}
