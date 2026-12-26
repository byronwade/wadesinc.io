import { AppLink as Link } from "@/components/AppLink";
import { paperPath, papers } from "@/lib/papers";

export function PaperBoard() {
  return (
    <div className="ledger">
      {papers.map((paper) => (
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
  );
}
