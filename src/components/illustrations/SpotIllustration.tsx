import type { ReactNode } from "react";

export type SpotId =
  | "dits-media"
  | "dits-history"
  | "producer"
  | "subfield"
  | "thorbis"
  | "plumbing"
  | "leaks"
  | "wormhole"
  | "memoria";

type SpotIllustrationProps = {
  id: SpotId;
};

export function SpotIllustration({ id }: SpotIllustrationProps) {
  switch (id) {
    case "dits-media":
      return <DitsMediaSpot />;
    case "dits-history":
      return <DitsHistorySpot />;
    case "producer":
      return <ProducerSpot />;
    case "subfield":
      return <SubfieldSpot />;
    case "thorbis":
      return <ThorbisSpot />;
    case "plumbing":
      return <PlumbingSpot />;
    case "leaks":
      return <LeaksSpot />;
    case "wormhole":
      return <WormholeSpot />;
    case "memoria":
      return <MemoriaSpot />;
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

export function spotForPaper(slug: string): SpotId | null {
  switch (slug) {
    case "dits-structure-aware-media-versions":
      return "dits-media";
    case "dits-exact-local-history":
      return "dits-history";
    case "producer-checkable-ai-actions":
      return "producer";
    case "subfield-septic-retrofit-treatment":
      return "subfield";
    default:
      return null;
  }
}

export function spotForEntity(slug: string): SpotId | null {
  switch (slug) {
    case "dits":
      return "dits-history";
    case "producer":
      return "producer";
    case "subfield":
      return "subfield";
    case "thorbis":
      return "thorbis";
    case "wades-plumbing-and-septic":
      return "plumbing";
    case "wormhole":
      return "wormhole";
    case "memoria":
      return "memoria";
    default:
      return null;
  }
}

function Frame({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <svg
      className="illu illu-spot"
      viewBox="0 0 640 240"
      role="img"
      aria-label={title}
    >
      <rect className="illu-plane" x="8" y="8" width="624" height="224" rx="14" />
      {children}
    </svg>
  );
}

function DitsMediaSpot() {
  return (
    <Frame title="MP4 container cutaway with a 98-byte recipe entering a decoder">
      <rect className="illu-fill" x="36" y="48" width="250" height="144" rx="8" />
      <text className="illu-meta" x="52" y="72">
        Prepared MP4
      </text>
      <rect className="illu-fill" x="52" y="88" width="48" height="36" rx="3" />
      <rect className="illu-fill" x="108" y="88" width="48" height="36" rx="3" />
      <rect className="illu-fill" x="164" y="88" width="48" height="36" rx="3" />
      <rect className="illu-fill" x="220" y="88" width="48" height="36" rx="3" />
      <path className="illu-line" d="M52 140 H268 M52 158 H220" />
      <rect className="illu-accent-fill" x="52" y="168" width="28" height="10" rx="2" />
      <path className="illu-accent-line" d="M286 120 H348" />
      <rect className="illu-fill" x="348" y="78" width="92" height="84" rx="8" />
      <text className="illu-label" x="366" y="116">
        98-byte
      </text>
      <text className="illu-meta" x="366" y="136">
        recipe
      </text>
      <path className="illu-accent-line" d="M440 120 H492" />
      <rect className="illu-fill" x="492" y="70" width="112" height="100" rx="8" />
      <text className="illu-label" x="512" y="112">
        Decoder
      </text>
      <text className="illu-meta" x="512" y="132">
        +17 brightness
      </text>
      <text className="illu-meta" x="36" y="214">
        Receiver already holds the source. Not a 500 GB rewrite.
      </text>
    </Frame>
  );
}

function DitsHistorySpot() {
  return (
    <Frame title="FastCDC chunk strata feeding BLAKE3 IDs and a Git commit graph">
      <g transform="translate(36 56)">
        <rect className="illu-fill" x="0" y="28" width="46" height="22" rx="3" />
        <rect className="illu-fill" x="54" y="12" width="70" height="38" rx="3" />
        <rect className="illu-fill" x="132" y="34" width="38" height="16" rx="3" />
        <rect className="illu-fill" x="178" y="8" width="82" height="42" rx="3" />
        <text className="illu-meta" x="0" y="78">
          FastCDC strata
        </text>
      </g>
      <path className="illu-accent-line" d="M310 92 H352" />
      <g transform="translate(360 48)">
        <circle className="illu-fill" cx="28" cy="28" r="16" />
        <circle className="illu-fill" cx="78" cy="18" r="16" />
        <circle className="illu-fill" cx="78" cy="58" r="16" />
        <circle className="illu-accent" cx="128" cy="38" r="16" />
        <path className="illu-line" d="M44 28 H62 M78 34 V42 M94 28 H112 M94 50 H112" />
        <text className="illu-meta" x="0" y="96">
          BLAKE3 DAG
        </text>
      </g>
      <g transform="translate(36 150)">
        <circle className="illu-fill" cx="16" cy="16" r="10" />
        <circle className="illu-fill" cx="56" cy="16" r="10" />
        <circle className="illu-accent" cx="96" cy="16" r="10" />
        <path className="illu-line" d="M26 16 H46 M66 16 H86" />
        <text className="illu-meta" x="120" y="20">
          Embedded Git objects for text
        </text>
      </g>
    </Frame>
  );
}

function ProducerSpot() {
  return (
    <Frame title="Studio control surface with a typed-plan verification gate">
      <rect className="illu-fill" x="32" y="44" width="168" height="112" rx="8" />
      <path className="illu-line" d="M48 68 H184 M48 88 H160 M48 108 H172" />
      <rect className="illu-accent-fill" x="48" y="124" width="54" height="12" rx="2" />
      <text className="illu-meta" x="32" y="176">
        Live Program
      </text>
      <path className="illu-line" d="M200 100 H236" />
      <rect className="illu-fill" x="236" y="56" width="88" height="40" rx="6" />
      <rect className="illu-fill" x="348" y="56" width="100" height="40" rx="6" />
      <rect className="illu-fill" x="292" y="120" width="112" height="40" rx="6" />
      <path className="illu-accent-line" d="M324 76 H348 M398 96 V120" />
      <text className="illu-label" x="252" y="81">
        Plan
      </text>
      <text className="illu-label" x="368" y="81">
        Guard
      </text>
      <text className="illu-label" x="312" y="145">
        Apply
      </text>
      <rect className="illu-fill" x="476" y="72" width="128" height="72" rx="8" />
      <path className="illu-line" d="M492 96 H588 M492 116 H560" />
      <text className="illu-meta" x="476" y="164">
        Program output
      </text>
      <text className="illu-meta" x="32" y="214">
        Only the editor dispatches a current plan, in order.
      </text>
    </Frame>
  );
}

function SubfieldSpot() {
  return (
    <Frame title="Two-compartment tank cross-section with four concept stages">
      <path className="illu-line" d="M48 168 H592" />
      <path className="illu-line" d="M72 168 V72 H568 V168" />
      <path className="illu-line" d="M320 72 V168" />
      <rect className="illu-fill" x="96" y="96" width="88" height="52" rx="4" />
      <rect className="illu-fill" x="196" y="108" width="96" height="40" rx="4" />
      <rect className="illu-fill" x="348" y="100" width="80" height="48" rx="4" />
      <rect className="illu-fill" x="448" y="112" width="88" height="36" rx="4" />
      <text className="illu-meta" x="96" y="90">
        1 Settle
      </text>
      <text className="illu-meta" x="196" y="102">
        2 Treat
      </text>
      <text className="illu-meta" x="348" y="94">
        3 UV
      </text>
      <text className="illu-meta" x="448" y="106">
        4 Dose
      </text>
      <circle className="illu-accent-fill" cx="140" cy="122" r="4" />
      <path className="illu-accent-line" d="M348 124 H428" />
      <text className="illu-meta" x="72" y="204">
        Untested development preview. Not a released treatment train.
      </text>
    </Frame>
  );
}

function ThorbisSpot() {
  return (
    <Frame title="Field-service board with a job row and dispatch path">
      <rect className="illu-fill" x="40" y="48" width="220" height="144" rx="8" />
      <rect className="illu-fill" x="56" y="68" width="188" height="28" rx="4" />
      <rect className="illu-fill" x="56" y="106" width="188" height="28" rx="4" />
      <rect className="illu-accent" x="56" y="144" width="188" height="28" rx="4" />
      <path className="illu-accent-line" d="M260 120 H320" />
      <rect className="illu-fill" x="320" y="72" width="120" height="96" rx="8" />
      <path className="illu-line" d="M340 100 H420 M340 120 H400" />
      <circle className="illu-accent-fill" cx="500" cy="120" r="28" />
      <path className="illu-line" d="M488 120 H512 M500 108 V132" />
      <text className="illu-meta" x="40" y="214">
        Job, stop, tech. Public site and iOS source.
      </text>
    </Frame>
  );
}

function PlumbingSpot() {
  return (
    <Frame title="Trade drawing of a house line, cleanout, and septic tank">
      <path className="illu-line" d="M48 88 H180 V128 H300" />
      <rect className="illu-fill" x="180" y="72" width="36" height="28" rx="3" />
      <path className="illu-line" d="M300 128 H360" />
      <path className="illu-line" d="M360 88 H560 V176 H360 Z" />
      <path className="illu-line" d="M460 88 V176" />
      <circle className="illu-accent-fill" cx="198" cy="86" r="4" />
      <text className="illu-meta" x="48" y="204">
        Wade&apos;s Plumbing &amp; Septic, trade DBA of Wade&apos;s Inc.
      </text>
    </Frame>
  );
}

function LeaksSpot() {
  return (
    <Frame title="Camera and timeline marks for the Leaks and Logic channel">
      <rect className="illu-fill" x="48" y="56" width="200" height="120" rx="8" />
      <circle className="illu-line" cx="148" cy="116" r="28" />
      <circle className="illu-accent" cx="148" cy="116" r="10" />
      <path className="illu-line" d="M280 80 H560 M280 116 H520 M280 152 H540" />
      <rect className="illu-accent-fill" x="280" y="168" width="72" height="10" rx="2" />
      <text className="illu-meta" x="48" y="204">
        Public channel site: leaksandlogic.com
      </text>
    </Frame>
  );
}

function WormholeSpot() {
  return (
    <Frame title="Peer-to-peer mount between two local folders">
      <rect className="illu-fill" x="48" y="64" width="160" height="112" rx="8" />
      <rect className="illu-fill" x="432" y="64" width="160" height="112" rx="8" />
      <path className="illu-accent-line" d="M208 120 H432" />
      <circle className="illu-accent-fill" cx="320" cy="120" r="6" />
      <text className="illu-meta" x="48" y="204">
        Public engineering project. Not a research paper.
      </text>
    </Frame>
  );
}

function MemoriaSpot() {
  return (
    <Frame title="Git history marks linking files that change together">
      <circle className="illu-fill" cx="120" cy="88" r="18" />
      <circle className="illu-fill" cx="220" cy="88" r="18" />
      <circle className="illu-fill" cx="170" cy="156" r="18" />
      <circle className="illu-accent" cx="320" cy="120" r="18" />
      <path className="illu-line" d="M138 88 H202 M132 102 L158 142 M208 102 L182 142" />
      <path className="illu-accent-line" d="M188 156 H302" />
      <text className="illu-meta" x="48" y="204">
        Public engineering project. Not a research paper.
      </text>
    </Frame>
  );
}
