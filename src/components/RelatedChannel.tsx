export function RelatedChannel() {
  return (
    <div className="ledger">
      <article className="ledger-row">
        <div className="ledger-main">
          <p className="ledger-kicker">Public channel</p>
          <a
            className="ledger-title"
            href="https://leaksandlogic.com/"
            rel="noreferrer"
          >
            Leaks &amp; Logic
          </a>
          <p className="ledger-summary">
            Producer was built for the media work Byron Wade does, including the
            YouTube channel Leaks &amp; Logic.
          </p>
          <div className="inline-links">
            <a href="https://leaksandlogic.com/" rel="noreferrer">
              Live site
            </a>
          </div>
        </div>
        <div className="ledger-aside">
          <span>Public site</span>
        </div>
      </article>
    </div>
  );
}
