import { SpotIllustration } from "@/components/illustrations/SpotIllustration";

export function LeaksCard() {
  return (
    <article className="sheet illu-card">
      <div className="illu-card-art">
        <SpotIllustration id="leaks" />
      </div>
      <div className="illu-card-body">
        <p className="entity-name">Leaks &amp; Logic</p>
        <div className="entity-role">Public channel</div>
        <p className="entity-summary">
          Producer was built for the media work Byron Wade does, including the
          YouTube channel Leaks &amp; Logic.
        </p>
        <div className="inline-links">
          <a href="https://leaksandlogic.com/" rel="noreferrer">
            Live site
          </a>
        </div>
        <div className="entity-status">Public site</div>
      </div>
    </article>
  );
}
