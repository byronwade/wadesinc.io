"use client";

import { AppLink as Link } from "@/components/AppLink";
import { useMemo, useState } from "react";
import { SpotIllustration, spotForPaper } from "@/components/illustrations/SpotIllustration";
import { paperDomains, paperPath, papers, paperStatuses } from "@/lib/papers";
import type { PaperDomain, PaperStatus } from "@/lib/papers/types";

type DomainFilter = "All" | PaperDomain;
type StatusFilter = "All" | PaperStatus;

export function PaperIndex() {
  const [domain, setDomain] = useState<DomainFilter>("All");
  const [status, setStatus] = useState<StatusFilter>("All");

  const visible = useMemo(
    () =>
      papers.filter((paper) => {
        const domainOk = domain === "All" || paper.domain === domain;
        const statusOk = status === "All" || paper.status === status;
        return domainOk && statusOk;
      }),
    [domain, status],
  );

  return (
    <div className="paper-index">
      <div className="filter-bar" role="group" aria-label="Filter papers">
        <FilterGroup
          label="Domain"
          value={domain}
          options={["All", ...paperDomains]}
          onChange={(value) => setDomain(value as DomainFilter)}
        />
        <FilterGroup
          label="Status"
          value={status}
          options={["All", ...paperStatuses]}
          onChange={(value) => setStatus(value as StatusFilter)}
        />
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">
          <p className="note">No papers match those filters.</p>
          <button
            type="button"
            className="quiet"
            onClick={() => {
              setDomain("All");
              setStatus("All");
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="illu-card-grid">
          {visible.map((paper) => {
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
      )}
    </div>
  );
}

function FilterGroup({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="filter-group">
      <p className="caption">{label}</p>
      <div className="filter-options">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={option === value ? "filter-chip is-current" : "filter-chip"}
            aria-pressed={option === value}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
