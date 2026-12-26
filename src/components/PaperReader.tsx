"use client";

import { AppLink as Link } from "@/components/AppLink";
import { useEffect, useMemo, useState } from "react";
import { CitationBlock } from "@/components/CitationBlock";
import { PaperDiagram } from "@/components/diagrams/PaperDiagram";
import { papers, paperPath } from "@/lib/papers";
import type { Paper, PaperBlock } from "@/lib/papers/types";

function useActiveHeading(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");
  const key = ids.join("|");

  useEffect(() => {
    const list = key.split("|").filter(Boolean);
    if (list.length === 0) {
      return;
    }

    const hash = window.location.hash.slice(1);
    if (hash && list.includes(hash)) {
      setActiveId(hash);
    }

    const elements = list
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              left.boundingClientRect.top - right.boundingClientRect.top,
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: [0, 0.25, 1],
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    const onHashChange = () => {
      const next = window.location.hash.slice(1);
      if (next && list.includes(next)) {
        setActiveId(next);
      }
    };
    window.addEventListener("hashchange", onHashChange);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [key]);

  return activeId;
}

type PaperReaderProps = {
  paper: Paper;
};

export function PaperReader({ paper }: PaperReaderProps) {
  const [reading, setReading] = useState(false);
  const index = papers.findIndex((item) => item.slug === paper.slug);
  const previous = index > 0 ? papers[index - 1] : null;
  const next = index >= 0 && index < papers.length - 1 ? papers[index + 1] : null;
  const headingIds = useMemo(
    () => [...paper.sections.map((section) => section.id), "citation"],
    [paper],
  );
  const activeHeading = useActiveHeading(headingIds);

  return (
    <article className={reading ? "paper-page is-reading" : "paper-page"}>
      <div className="paper-toolbar">
        <p className="paper-crumb">
          <Link href="/papers">Papers</Link>
          <span aria-hidden="true">/</span>
          <span className="paper-id paper-id-inline">{paper.id}</span>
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
                <a
                  href={`#${section.id}`}
                  className={
                    activeHeading === section.id ? "is-current" : undefined
                  }
                  aria-current={
                    activeHeading === section.id ? "location" : undefined
                  }
                >
                  <span className="toc-num">
                    {String(sectionIndex + 1).padStart(2, "0")}
                  </span>{" "}
                  {section.title}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#citation"
                className={
                  activeHeading === "citation" ? "is-current" : undefined
                }
                aria-current={
                  activeHeading === "citation" ? "location" : undefined
                }
              >
                <span className="toc-num">
                  {String(paper.sections.length + 1).padStart(2, "0")}
                </span>{" "}
                Citation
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
