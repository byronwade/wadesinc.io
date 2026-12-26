export function LetterPlate() {
  return (
    <svg
      className="illu illu-letter"
      viewBox="0 0 640 160"
      role="img"
      aria-label="Wade's Inc. monogram plate"
    >
      <rect className="illu-plane" x="4" y="4" width="632" height="152" rx="12" />
      <rect className="illu-fill" x="28" y="28" width="104" height="104" rx="12" />
      <text className="illu-monogram" x="80" y="96" textAnchor="middle">
        W
      </text>
      <path className="illu-line" d="M156 48 H600 M156 80 H520 M156 112 H560" />
      <circle className="illu-accent-fill" cx="600" cy="48" r="4" />
      <text className="illu-meta" x="156" y="140">
        Owner and manager letter, December 2026
      </text>
    </svg>
  );
}
