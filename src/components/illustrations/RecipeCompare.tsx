"use client";

import { useState } from "react";

type CompareMode = "payload" | "instruction";

export function RecipeCompare() {
  const [mode, setMode] = useState<CompareMode>("payload");

  return (
    <div className="recipe-compare">
      <div className="recipe-compare-head">
        <p className="recipe-kicker">
          1 TB raw movie, +17. Recorded 26 December 2026.
        </p>
        <div className="filter-options" role="group" aria-label="Comparison view">
          <button
            type="button"
            className={mode === "payload" ? "filter-chip is-current" : "filter-chip"}
            aria-pressed={mode === "payload"}
            onClick={() => setMode("payload")}
          >
            Changed media bytes
          </button>
          <button
            type="button"
            className={
              mode === "instruction" ? "filter-chip is-current" : "filter-chip"
            }
            aria-pressed={mode === "instruction"}
            onClick={() => setMode("instruction")}
          >
            98-byte instruction
          </button>
        </div>
      </div>

      {mode === "payload" ? (
        <div className="recipe-stage">
          <div className="recipe-bar recipe-bar-wide" />
          <p className="recipe-value">500,000,000,000 changed media bytes</p>
          <p className="recipe-note">
            A rendered copy would differ in nearly half a trillion stored byte
            positions. The receiver already held the source.
          </p>
        </div>
      ) : (
        <div className="recipe-stage">
          <div className="recipe-bar recipe-bar-short" />
          <p className="recipe-value">98-byte instruction</p>
          <p className="recipe-note">
            New objects: 2,503. HTTP: 3,576. A first transfer still needs the
            source. This is not a network-savings claim.
          </p>
        </div>
      )}
    </div>
  );
}
