"use client";

import { AppLink as Link } from "@/components/AppLink";
import { useState } from "react";
import { CitationBlock } from "@/components/CitationBlock";
import { PaperDiagram } from "@/components/diagrams/PaperDiagram";
import {
  SpotIllustration,
  spotForPaper,
} from "@/components/illustrations/SpotIllustration";
import type { Paper, PaperBlock } from "@/lib/papers/types";

type PaperReaderProps = {
  paper: Paper;
};

export function PaperReader({ paper }: PaperReaderProps) {
  const [reading, setReading] = useState(false);
  const mastheadSpot = spotForPaper(paper.slug);

  return (
    <article className={reading ? "paper-page is-reading" : "paper-page"}>
      <div className="paper-toolbar">
        <button
          type="button"
          className="quiet"
          aria-pressed={reading}
          onClick={() => setReading((value) => !value)}
        >
          {reading ? "Exit reading mode" : "Reading mode"}
        </button>
        <button type="button" className="quiet" onClick={() => window.print()}>
          Print
        </button>
      </div>

      <div className="paper-shell">
        <nav className="paper-toc" aria-label="Paper contents">
          <p className="caption">Contents</p>
          <ol>
            {paper.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
            <li>
              <a href="#citation">Citation</a>
            </li>
          </ol>
        </nav>

        <div className="paper-body sheet">
          <header className="paper-masthead">
            {mastheadSpot ? (
              <div className="paper-masthead-art">
                <SpotIllustration id={mastheadSpot} />
              </div>
            ) : null}
            <p className="paper-id">{paper.id}</p>
            <h1>{paper.title}</h1>
            <p className="paper-status">{paper.status}</p>
            <dl className="paper-facts">
              <div>
                <dt>Record date</dt>
                <dd>{paper.recordDateLabel}</dd>
              </div>
              <div>
                <dt>Authors</dt>
                <dd>{paper.authors.join(", ")}</dd>
              </div>
              {paper.license ? (
                <div>
                  <dt>License</dt>
                  <dd>{paper.license}</dd>
                </div>
              ) : null}
            </dl>
            <p className="note">{paper.affiliationNote}</p>
            <div className="inline-links">
              {paper.links.map((link) => (
                <a key={link.href} href={link.href} rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </header>

          {paper.sections.map((section) => (
            <section className="paper-section" id={section.id} key={section.id}>
              <h2>
                <a href={`#${section.id}`}>{section.title}</a>
              </h2>
              {section.blocks.map((block, index) => (
                <PaperBlockView
                  key={`${section.id}-${index}`}
                  block={block}
                />
              ))}
            </section>
          ))}

          <section className="paper-section" id="citation">
            <h2>
              <a href="#citation">Citation</a>
            </h2>
            <CitationBlock
              plain={paper.citationPlain}
              bibtex={paper.citationBibtex}
            />
          </section>

          <p className="note">
            <Link className="text-link" href="/papers">
              Back to papers
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}

function PaperBlockView({ block }: { block: PaperBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "note":
      return <p className="paper-note">{block.text}</p>;
    case "table":
      return (
        <figure className="paper-table-wrap">
          <figcaption>{block.table.caption}</figcaption>
          <div className="paper-table-scroll">
            <table>
              <thead>
                <tr>
                  {block.table.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.table.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell, index) => (
                      <td key={`${cell}-${index}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.table.note ? <p className="note">{block.table.note}</p> : null}
        </figure>
      );
    case "diagram":
      return (
        <figure className="paper-diagram">
          <p className="figure-id">{block.figure}</p>
          <PaperDiagram id={block.id} />
          <figcaption>
            <span className="figure-id">{block.figure}</span> {block.caption}
          </figcaption>
        </figure>
      );
    default: {
      const exhaustive: never = block;
      return exhaustive;
    }
  }
}
