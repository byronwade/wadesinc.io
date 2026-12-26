"use client";

import { useState } from "react";

type CitationBlockProps = {
  plain: string;
  bibtex: string;
};

export function CitationBlock({ plain, bibtex }: CitationBlockProps) {
  const [copied, setCopied] = useState<"plain" | "bibtex" | null>(null);

  async function copy(kind: "plain" | "bibtex", value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(kind);
  }

  return (
    <div className="citation-block">
      <div className="citation-card">
        <div className="citation-head">
          <h3>Plain citation</h3>
          <button
            type="button"
            className="quiet"
            onClick={() => copy("plain", plain)}
          >
            {copied === "plain" ? "Copied" : "Copy citation"}
          </button>
        </div>
        <p>{plain}</p>
      </div>
      <div className="citation-card">
        <div className="citation-head">
          <h3>BibTeX</h3>
          <button
            type="button"
            className="quiet"
            onClick={() => copy("bibtex", bibtex)}
          >
            {copied === "bibtex" ? "Copied" : "Copy BibTeX"}
          </button>
        </div>
        <pre>{bibtex}</pre>
      </div>
    </div>
  );
}
