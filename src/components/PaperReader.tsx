"use client";

import { AppLink as Link } from "@/components/AppLink";
import { useState } from "react";
import { CitationBlock } from "@/components/CitationBlock";
import { PaperDiagram } from "@/components/diagrams/PaperDiagram";
import { papers, paperPath } from "@/lib/papers";
import type { Paper, PaperBlock } from "@/lib/papers/types";

type PaperReaderProps = {
  paper: Paper;
};

export function PaperReader({ paper }: PaperReaderProps) {
  const [reading, setReading] = useState(false);
  const index = papers.findIndex((item) => item.slug === paper.slug);
  const previous = index > 0 ? papers[index - 1] : null;
  const next = index >= 0 && index < papers.length - 1 ? papers[index + 1] : null;

  return (
    <article className={reading ? "paper-page is-reading" : "paper-page"}>
      <div className="paper-toolbar">
        <p className="paper-crumb">
          <Link href="/papers">Papers</Link>
          <span aria-hidden="true">/</span>
          <span>{paper.id}</span>
        </p>
        <div className="inline-links toolbar-actions">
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
      </div>

      <div className="paper-shell">
        <nav className="paper-toc" aria-label="Paper contents">
          <p className="rail-index">Contents</p>
          <ol>
            {paper.sections.map((section, sectionIndex) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  {String(sectionIndex + 1).padStart(2, "0")} {section.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#citation">
                {String(paper.sections.length + 1).padStart(2, "0")} Citation
              </a>
            </li>
          </ol>
        </nav>

        <div className="paper-body">
          <header className="paper-masthead">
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
              <div>
                <dt>Domain</dt>
                <dd>{paper.domain}</dd>
              </div>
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
              {section.blocks.map((block, blockIndex) => (
                <PaperBlockView
                  key={`${section.id}-${blockIndex}`}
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

          <nav className="paper-pager" aria-label="Adjacent papers">
            {previous ? (
              <Link href={paperPath(previous)}>
                <span className="caption">Previous</span>
                <strong>{previous.shortTitle}</strong>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link className="paper-pager-next" href={paperPath(next)}>
                <span className="caption">Next</span>
                <strong>{next.shortTitle}</strong>
              </Link>
            ) : (
              <span />
            )}
          </nav>

          <p className="note">
            <Link className="text-link" href="/papers">
              Back to the papers index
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
                    {row.map((cell, cellIndex) => (
                      <td key={`${cell}-${cellIndex}`}>{cell}</td>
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
