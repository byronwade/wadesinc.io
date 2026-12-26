export function EcosystemMap() {
  return (
    <figure className="illu-figure sheet">
      <svg
        className="illu illu-map illu-map-desktop"
        viewBox="0 0 960 420"
        role="img"
        aria-labelledby="ecosystem-title"
      >
        <title id="ecosystem-title">
          Public map of Wade&apos;s Inc. operating work and applied research
        </title>
        <rect className="illu-fill" x="360" y="28" width="240" height="64" rx="10" />
        <text className="illu-label" x="480" y="56" textAnchor="middle">
          Wade&apos;s Inc.
        </text>
        <text className="illu-meta" x="480" y="76" textAnchor="middle">
          California corporation
        </text>
        <path className="illu-line" d="M480 92 V128 H180 V156" />
        <path className="illu-line" d="M480 128 H780 V156" />
        <rect className="illu-fill" x="60" y="156" width="240" height="72" rx="10" />
        <text className="illu-label" x="180" y="186" textAnchor="middle">
          Wade&apos;s Plumbing &amp; Septic
        </text>
        <text className="illu-meta" x="180" y="206" textAnchor="middle">
          Trade DBA
        </text>
        <rect className="illu-fill" x="660" y="156" width="240" height="72" rx="10" />
        <text className="illu-label" x="780" y="186" textAnchor="middle">
          Thorbis
        </text>
        <text className="illu-meta" x="780" y="206" textAnchor="middle">
          Founded by Byron Wade
        </text>
        <path className="illu-line" d="M180 228 V268" />
        <path className="illu-line" d="M180 268 H820" />
        <path className="illu-line" d="M160 268 V292" />
        <path className="illu-line" d="M400 268 V292" />
        <path className="illu-line" d="M620 268 V292" />
        <path className="illu-line" d="M820 268 V292" />
        <rect className="illu-fill" x="60" y="292" width="200" height="72" rx="10" />
        <text className="illu-label" x="160" y="322" textAnchor="middle">
          Subfield
        </text>
        <text className="illu-meta" x="160" y="342" textAnchor="middle">
          Development preview
        </text>
        <rect className="illu-fill" x="300" y="292" width="200" height="72" rx="10" />
        <text className="illu-label" x="400" y="322" textAnchor="middle">
          Dits
        </text>
        <text className="illu-meta" x="400" y="342" textAnchor="middle">
          Alpha v0.1.5
        </text>
        <rect className="illu-fill" x="520" y="292" width="200" height="72" rx="10" />
        <text className="illu-label" x="620" y="322" textAnchor="middle">
          Producer
        </text>
        <text className="illu-meta" x="620" y="342" textAnchor="middle">
          Public GPL-2.0
        </text>
        <rect className="illu-fill" x="740" y="292" width="160" height="72" rx="10" />
        <text className="illu-label" x="820" y="322" textAnchor="middle">
          Leaks &amp; Logic
        </text>
        <text className="illu-meta" x="820" y="342" textAnchor="middle">
          Public channel
        </text>
      </svg>

      <div className="map-mobile" aria-label="Public map of Wade's Inc. operating work and applied research">
        <div className="map-node">
          <p className="map-node-title">Wade&apos;s Inc.</p>
          <p className="map-node-meta">California corporation</p>
        </div>
        <div className="map-node">
          <p className="map-node-title">Wade&apos;s Plumbing &amp; Septic</p>
          <p className="map-node-meta">Trade DBA</p>
        </div>
        <div className="map-node">
          <p className="map-node-title">Thorbis</p>
          <p className="map-node-meta">Founded by Byron Wade</p>
        </div>
        <div className="map-node">
          <p className="map-node-title">Subfield</p>
          <p className="map-node-meta">Development preview, untested</p>
        </div>
        <div className="map-node">
          <p className="map-node-title">Dits</p>
          <p className="map-node-meta">Alpha v0.1.5</p>
        </div>
        <div className="map-node">
          <p className="map-node-title">Producer</p>
          <p className="map-node-meta">Public GPL-2.0</p>
        </div>
        <div className="map-node">
          <p className="map-node-title">Leaks &amp; Logic</p>
          <p className="map-node-meta">Public channel</p>
        </div>
      </div>

      <figcaption>
        Public map of the work. This is not a filing of corporate subsidiaries.
        Subfield sits with the septic field work. Dits and Producer sit with
        open media and software workflows. Leaks &amp; Logic is the public
        channel site.
      </figcaption>
    </figure>
  );
}
