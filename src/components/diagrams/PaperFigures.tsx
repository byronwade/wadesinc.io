export function DitsMp4Cutaway() {
  return (
    <svg
      className="diagram-svg diagram-figure"
      viewBox="0 0 860 320"
      role="img"
      aria-labelledby="mp4-cutaway-title"
    >
      <title id="mp4-cutaway-title">
        Prepared MP4 cutaway with a 98-byte recipe entering a decoder
      </title>
      <rect className="illu-plane" x="12" y="12" width="836" height="296" rx="14" />
      <text className="illu-meta" x="32" y="40">
        Prepared MP4 container
      </text>
      <rect className="illu-fill" x="32" y="56" width="360" height="196" rx="10" />
      <text className="illu-label" x="48" y="82">
        ftyp / moov / mdat
      </text>
      <rect className="illu-fill" x="48" y="100" width="70" height="48" rx="4" />
      <rect className="illu-fill" x="128" y="100" width="70" height="48" rx="4" />
      <rect className="illu-fill" x="208" y="100" width="70" height="48" rx="4" />
      <rect className="illu-fill" x="288" y="100" width="70" height="48" rx="4" />
      <path className="illu-line" d="M48 168 H360 M48 188 H300" />
      <rect className="illu-accent-fill" x="48" y="208" width="36" height="16" rx="2" />
      <text className="illu-meta" x="92" y="220">
        Shared display control
      </text>
      <path className="illu-accent-line" d="M392 154 H448" />
      <rect className="illu-fill" x="448" y="108" width="120" height="92" rx="10" />
      <text className="illu-label" x="508" y="146" textAnchor="middle">
        98-byte
      </text>
      <text className="illu-meta" x="508" y="166" textAnchor="middle">
        recipe packet
      </text>
      <path className="illu-accent-line" d="M568 154 H624" />
      <rect className="illu-fill" x="624" y="88" width="196" height="132" rx="10" />
      <text className="illu-label" x="722" y="128" textAnchor="middle">
        Decoder pipeline
      </text>
      <path className="illu-line" d="M648 152 H796 M648 172 H760" />
      <text className="illu-meta" x="722" y="196" textAnchor="middle">
        +17 brightness
      </text>
      <text className="illu-meta" x="32" y="284">
        Receiver already holds the source. Not a 500 GB rewrite.
      </text>
    </svg>
  );
}

export function DitsChunkDag() {
  return (
    <svg
      className="diagram-svg diagram-figure"
      viewBox="0 0 860 300"
      role="img"
      aria-labelledby="chunk-dag-title"
    >
      <title id="chunk-dag-title">
        FastCDC chunk strata feeding a BLAKE3 Merkle DAG and embedded Git commits
      </title>
      <rect className="illu-plane" x="12" y="12" width="836" height="276" rx="14" />
      <text className="illu-meta" x="32" y="40">
        FastCDC strata
      </text>
      <rect className="illu-fill" x="32" y="72" width="52" height="28" rx="3" />
      <rect className="illu-fill" x="92" y="56" width="78" height="44" rx="3" />
      <rect className="illu-fill" x="178" y="80" width="44" height="20" rx="3" />
      <rect className="illu-fill" x="230" y="48" width="90" height="52" rx="3" />
      <rect className="illu-fill" x="328" y="68" width="60" height="32" rx="3" />
      <path className="illu-accent-line" d="M400 80 H448" />
      <text className="illu-meta" x="468" y="40">
        BLAKE3 Merkle DAG
      </text>
      <circle className="illu-fill" cx="500" cy="88" r="18" />
      <circle className="illu-fill" cx="560" cy="64" r="18" />
      <circle className="illu-fill" cx="560" cy="112" r="18" />
      <circle className="illu-accent" cx="624" cy="88" r="18" />
      <path className="illu-line" d="M518 88 H542 M560 82 V94 M578 72 H606 M578 104 H606" />
      <text className="illu-meta" x="32" y="168">
        Embedded Git commit graph for text
      </text>
      <circle className="illu-fill" cx="64" cy="208" r="14" />
      <circle className="illu-fill" cx="124" cy="208" r="14" />
      <circle className="illu-fill" cx="184" cy="208" r="14" />
      <circle className="illu-accent" cx="244" cy="208" r="14" />
      <path className="illu-line" d="M78 208 H110 M138 208 H170 M198 208 H230" />
      <text className="illu-meta" x="280" y="212">
        libgit2 objects sit beside binary manifests
      </text>
      <text className="illu-meta" x="32" y="268">
        Unchanged chunks are reused. Reads verify content-derived identifiers.
      </text>
    </svg>
  );
}

export function ProducerStudio() {
  return (
    <svg
      className="diagram-svg diagram-figure"
      viewBox="0 0 860 320"
      role="img"
      aria-labelledby="producer-studio-title"
    >
      <title id="producer-studio-title">
        Broadcast studio control surface and timeline with a typed-plan gate
      </title>
      <rect className="illu-plane" x="12" y="12" width="836" height="296" rx="14" />
      <text className="illu-meta" x="32" y="40">
        Live Program
      </text>
      <rect className="illu-fill" x="32" y="52" width="220" height="128" rx="10" />
      <path className="illu-line" d="M48 80 H232 M48 104 H200 M48 128 H216" />
      <rect className="illu-accent-fill" x="48" y="148" width="64" height="14" rx="2" />
      <text className="illu-meta" x="272" y="40">
        Movie timeline, separate from Program
      </text>
      <rect className="illu-fill" x="272" y="52" width="280" height="36" rx="6" />
      <rect className="illu-fill" x="272" y="96" width="180" height="36" rx="6" />
      <rect className="illu-fill" x="272" y="140" width="240" height="36" rx="6" />
      <text className="illu-meta" x="32" y="204">
        Typed-plan gate
      </text>
      <rect className="illu-fill" x="32" y="216" width="110" height="44" rx="8" />
      <rect className="illu-fill" x="162" y="216" width="150" height="44" rx="8" />
      <rect className="illu-fill" x="332" y="216" width="170" height="44" rx="8" />
      <rect className="illu-fill" x="522" y="216" width="150" height="44" rx="8" />
      <path className="illu-accent-line" d="M142 238 H162 M312 238 H332 M502 238 H522" />
      <text className="illu-label" x="87" y="243" textAnchor="middle">
        AI Plan
      </text>
      <text className="illu-label" x="237" y="243" textAnchor="middle">
        Guard
      </text>
      <text className="illu-label" x="417" y="243" textAnchor="middle">
        Editor apply
      </text>
      <text className="illu-label" x="597" y="243" textAnchor="middle">
        Program
      </text>
      <text className="illu-meta" x="32" y="288">
        Public site: 1.0.1 has no editing timeline, captions, or 3D yet.
      </text>
    </svg>
  );
}

export function SubfieldCutaway() {
  return (
    <div className="figure-stack">
      <svg
        className="diagram-svg diagram-figure"
        viewBox="0 0 860 300"
        role="img"
        aria-labelledby="subfield-cutaway-title"
      >
        <title id="subfield-cutaway-title">
          Two-compartment tank cross-section with four concept stages
        </title>
        <rect className="illu-plane" x="12" y="12" width="836" height="276" rx="14" />
        <text className="illu-meta" x="32" y="40">
          Grade
        </text>
        <path className="illu-line" d="M32 56 H828" />
        <path className="illu-line" d="M80 56 V88 H780 V248 H80 Z" />
        <path className="illu-line" d="M430 88 V248" />
        <rect className="illu-fill" x="108" y="128" width="120" height="80" rx="6" />
        <rect className="illu-fill" x="248" y="140" width="140" height="68" rx="6" />
        <rect className="illu-fill" x="468" y="132" width="120" height="76" rx="6" />
        <rect className="illu-fill" x="612" y="144" width="128" height="64" rx="6" />
        <text className="illu-label" x="168" y="172" textAnchor="middle">
          1
        </text>
        <text className="illu-label" x="318" y="180" textAnchor="middle">
          2
        </text>
        <text className="illu-label" x="528" y="176" textAnchor="middle">
          3
        </text>
        <text className="illu-label" x="676" y="182" textAnchor="middle">
          4
        </text>
        <circle className="illu-accent-fill" cx="168" cy="196" r="5" />
        <path className="illu-line" d="M468 176 H588" />
        <text className="illu-meta" x="32" y="276">
          Untested development preview. Not a released treatment train.
        </text>
      </svg>
      <ol className="figure-legend">
        <li>1. Primary Settling</li>
        <li>2. Aeration &amp; Lift-Out Media</li>
        <li>3. Gravity UV Chamber</li>
        <li>4. Dosing &amp; Reporting</li>
      </ol>
      <p className="recipe-note">
        Approximately 600 GPD is a development duty, not a rating.
      </p>
    </div>
  );
}
