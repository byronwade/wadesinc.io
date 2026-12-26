"use client";

import { AppLink as Link } from "@/components/AppLink";
import { useMemo, useState } from "react";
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
        <div className="ledger">
          {visible.map((paper) => (
            <article className="ledger-row" key={paper.slug}>
              <div className="ledger-main">
                <p className="paper-id">{paper.id}</p>
                <Link className="ledger-title" href={paperPath(paper)}>
                  {paper.title}
                </Link>
                <p className="ledger-summary">{paper.summary}</p>
              </div>
              <div className="ledger-aside">
                <span>{paper.status}</span>
                <span>{paper.recordDateLabel}</span>
                <span>{paper.domain}</span>
              </div>
            </article>
          ))}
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
