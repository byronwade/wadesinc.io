"use client";

import { useState } from "react";

const throughput = [
  { label: "BLAKE3 hash (1 MiB)", value: 6713.14, display: "6,713.14 MB/s" },
  { label: "SHA-256 hash (1 MiB)", value: 1621.87, display: "1,621.87 MB/s" },
  { label: "FastCDC stream (32 MiB)", value: 1102.98, display: "1,102.98 MB/s" },
  { label: "FastCDC chunk (32 MiB)", value: 1086.61, display: "1,086.61 MB/s" },
] as const;

const maxThroughput = 6713.14;

type StoreRow = {
  tool: string;
  stored: string;
  dedup: string;
  width: number;
  zero: boolean;
};

type WorkloadId = "reexport" | "metadata" | "grade";

const workloads: Record<
  WorkloadId,
  { label: string; note: string; rows: StoreRow[] }
> = {
  reexport: {
    label: "Re-export a finished clip",
    note: "dits-generic recorded 0% dedup on this workload. git-lfs also recorded 0%.",
    rows: [
      { tool: "git-lfs", stored: "35,992,164", dedup: "0%", width: 99.2, zero: true },
      { tool: "restic", stored: "29,549,186", dedup: "17.9%", width: 81.5, zero: false },
      { tool: "borg", stored: "30,724,367", dedup: "14.6%", width: 84.7, zero: false },
      { tool: "xdelta3", stored: "28,312,800", dedup: "21.3%", width: 78.1, zero: false },
      {
        tool: "dits-generic",
        stored: "36,266,479",
        dedup: "0%",
        width: 100,
        zero: true,
      },
    ],
  },
  metadata: {
    label: "Metadata change",
    note: "git-lfs is not recorded for this workload. xdelta3 stored 298 bytes. dits-generic stored 176,014 bytes at 98.8% dedup.",
    rows: [
      { tool: "restic", stored: "3,596,831", dedup: "74.9%", width: 70.1, zero: false },
      { tool: "borg", stored: "5,131,954", dedup: "64.1%", width: 100, zero: false },
      { tool: "xdelta3", stored: "298", dedup: "100%", width: 2, zero: false },
      {
        tool: "dits-generic",
        stored: "176,014",
        dedup: "98.8%",
        width: 3.4,
        zero: false,
      },
    ],
  },
  grade: {
    label: "Whole-clip color grade",
    note: "Both restic and dits-generic recorded 0% dedup. git-lfs, borg, and xdelta3 are not recorded for this workload.",
    rows: [
      { tool: "restic", stored: "15,105,397", dedup: "0%", width: 99.2, zero: true },
      {
        tool: "dits-generic",
        stored: "15,223,852",
        dedup: "0%",
        width: 100,
        zero: true,
      },
    ],
  },
};

export function ThroughputChart() {
  return (
    <div className="bar-chart" role="img" aria-label="Recorded engine throughput">
      <p className="recipe-kicker">
        benchmarks/latest.json, 2026-08-04 03:21 UTC, commit 15a8bda
      </p>
      {throughput.map((row) => (
        <div className="bar-row" key={row.label}>
          <p className="bar-label">{row.label}</p>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{ width: `${(row.value / maxThroughput) * 100}%` }}
            />
          </div>
          <p className="bar-value">{row.display}</p>
        </div>
      ))}
      <p className="recipe-note">
        Observations for a specific commit, machine, and fixture. Not
        production-scale, network, memory, or universal storage-savings claims.
      </p>
    </div>
  );
}

export function StoreGrowthChart() {
  const [workload, setWorkload] = useState<WorkloadId>("reexport");
  const current = workloads[workload];

  return (
    <div className="bar-chart">
      <div className="filter-options" role="group" aria-label="Store-growth workload">
        {(Object.keys(workloads) as WorkloadId[]).map((id) => (
          <button
            key={id}
            type="button"
            className={id === workload ? "filter-chip is-current" : "filter-chip"}
            aria-pressed={id === workload}
            onClick={() => setWorkload(id)}
          >
            {workloads[id].label}
          </button>
        ))}
      </div>
      <p className="recipe-kicker">
        Comparative store growth, 2026-06-03, Apple M2 Pro. Stored bytes when
        committing version 2.
      </p>
      {current.rows.map((row) => (
        <div className="bar-row" key={row.tool}>
          <p className="bar-label">{row.tool}</p>
          <div className="bar-track">
            <div
              className={row.zero ? "bar-fill is-zero" : "bar-fill"}
              style={{ width: `${Math.max(row.width, 2)}%` }}
            />
          </div>
          <p className="bar-value">
            {row.stored} · {row.dedup} dedup
          </p>
        </div>
      ))}
      <p className="recipe-note">{current.note}</p>
      <p className="recipe-note">
        How much a commit saves depends on the edit. Re-encoding or exporting
        again can change most or all bytes.
      </p>
    </div>
  );
}

export function HttpBudgetChart() {
  return (
    <div className="bar-chart" role="img" aria-label="256-edit HTTP byte budget">
      <p className="recipe-kicker">
        256 sequential local changes on a 1 TB movie, after both repositories
        were primed.
      </p>
      <div className="bar-row">
        <p className="bar-label">HTTP bytes</p>
        <div className="bar-track">
          <div className="bar-fill" style={{ width: "100%" }} />
        </div>
        <p className="bar-value">920,234</p>
      </div>
      <div className="bar-row">
        <p className="bar-label">Recipe bytes</p>
        <div className="bar-track">
          <div className="bar-fill is-accent" style={{ width: "3.2%" }} />
        </div>
        <p className="bar-value">29,184</p>
      </div>
      <p className="recipe-note">
        Median edit 0.426 seconds. Median sync 0.726 seconds. These edits
        affected ranges in the last 32 MB of the movie. A final full peer
        replay passed.
      </p>
    </div>
  );
}
