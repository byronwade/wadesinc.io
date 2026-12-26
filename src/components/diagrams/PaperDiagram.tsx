import {
  DitsChunkDag,
  DitsMp4Cutaway,
  ProducerStudio,
  SubfieldCutaway,
} from "@/components/diagrams/PaperFigures";
import {
  HttpBudgetChart,
  StoreGrowthChart,
  ThroughputChart,
} from "@/components/diagrams/PaperCharts";
import {
  MediaRecipeStepper,
  ProducerStepper,
  SubfieldStepper,
} from "@/components/diagrams/PaperSteppers";
import type { PaperDiagramId } from "@/lib/papers/types";

type PaperDiagramProps = {
  id: PaperDiagramId;
};

export function PaperDiagram({ id }: PaperDiagramProps) {
  switch (id) {
    case "producer-plan":
      return <ProducerPlanDiagram />;
    case "dits-pipeline":
      return <DitsPipelineDiagram />;
    case "dits-recipe":
      return <DitsRecipeChart />;
    case "subfield-flow":
      return <SubfieldFlowDiagram />;
    case "dits-mp4-cutaway":
      return <DitsMp4Cutaway />;
    case "dits-chunk-dag":
      return <DitsChunkDag />;
    case "dits-throughput":
      return <ThroughputChart />;
    case "dits-store-growth":
      return <StoreGrowthChart />;
    case "dits-http-budget":
      return <HttpBudgetChart />;
    case "dits-media-stepper":
      return <MediaRecipeStepper />;
    case "producer-studio":
      return <ProducerStudio />;
    case "producer-stepper":
      return <ProducerStepper />;
    case "subfield-cutaway":
      return <SubfieldCutaway />;
    case "subfield-stepper":
      return <SubfieldStepper />;
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

function ProducerPlanDiagram() {
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 720 220"
      role="img"
      aria-labelledby="producer-plan-title"
    >
      <title id="producer-plan-title">
        Producer typed-plan verification loop
      </title>
      <DiagramBox x={16} y={78} w={120} h={64} label="Assistant" sub="typed plan" />
      <DiagramArrow x1={136} y1={110} x2={176} y2={110} />
      <DiagramBox x={176} y={78} w={140} h={64} label="Editor check" sub="project, Program, layer" />
      <DiagramArrow x1={316} y1={110} x2={356} y2={110} />
      <DiagramBox x={356} y={78} w={140} h={64} label="Dispatch" sub="in order" />
      <DiagramArrow x1={496} y1={110} x2={536} y2={110} />
      <DiagramBox x={536} y={78} w={168} h={64} label="One undo step" sub="person decides" />
      <path
        className="diagram-line"
        d="M620 142 V178 H236 V142"
        fill="none"
      />
      <text className="diagram-caption" x={360} y={200} textAnchor="middle">
        Offline tools measure and suggest. The editor applies only a current plan.
      </text>
    </svg>
  );
}

function DitsPipelineDiagram() {
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 720 200"
      role="img"
      aria-labelledby="dits-pipeline-title"
    >
      <title id="dits-pipeline-title">
        Dits FastCDC, BLAKE3, and Git pipeline
      </title>
      <DiagramBox x={16} y={48} w={120} h={64} label="Large binary" sub="content bytes" />
      <DiagramArrow x1={136} y1={80} x2={168} y2={80} />
      <DiagramBox x={168} y={48} w={120} h={64} label="FastCDC" sub="content chunks" />
      <DiagramArrow x1={288} y1={80} x2={320} y2={80} />
      <DiagramBox x={320} y={48} w={120} h={64} label="BLAKE3" sub="content IDs" />
      <DiagramArrow x1={440} y1={80} x2={472} y2={80} />
      <DiagramBox x={472} y={48} w={120} h={64} label="Manifest" sub="commit record" />
      <DiagramArrow x1={592} y1={80} x2={624} y2={80} />
      <DiagramBox x={608} y={48} w={96} h={64} label="Checkout" sub="exact bytes" />
      <DiagramBox x={168} y={132} w={272} h={48} label="Text path" sub="embedded Git objects" />
      <text className="diagram-caption" x={360} y={28} textAnchor="middle">
        Unchanged chunks are reused. Reads verify content-derived identifiers.
      </text>
    </svg>
  );
}

function DitsRecipeChart() {
  return (
    <div
      className="recipe-chart"
      role="img"
      aria-label="Recorded 98-byte instruction beside 500,000,000,000 changed media bytes"
    >
      <p className="recipe-kicker">1 TB raw movie, +17. Recorded 26 December 2026.</p>
      <div className="recipe-row">
        <div className="recipe-bar recipe-bar-wide" />
        <p>Changed media bytes: 500,000,000,000</p>
      </div>
      <div className="recipe-row">
        <div className="recipe-bar recipe-bar-short" />
        <p>Instruction: 98 bytes</p>
      </div>
      <p className="recipe-note">
        New objects: 2,503. HTTP: 3,576. The receiver already held the source.
      </p>
      <p className="recipe-note">
        A first transfer still needs the source. This is not a network-savings
        claim.
      </p>
    </div>
  );
}

function SubfieldFlowDiagram() {
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 720 180"
      role="img"
      aria-labelledby="subfield-flow-title"
    >
      <title id="subfield-flow-title">
        Subfield four-stage in-tank concept
      </title>
      <DiagramBox x={16} y={48} w={150} h={72} label="1. Settle" sub="Compartment 1" />
      <DiagramArrow x1={166} y1={84} x2={198} y2={84} />
      <DiagramBox x={198} y={48} w={150} h={72} label="2. Treat" sub="Air and media" />
      <DiagramArrow x1={348} y1={84} x2={380} y2={84} />
      <DiagramBox x={380} y={48} w={150} h={72} label="3. Polish" sub="Gravity UV" />
      <DiagramArrow x1={530} y1={84} x2={562} y2={84} />
      <DiagramBox x={562} y={48} w={142} h={72} label="4. Dose" sub="Wall station" />
      <text className="diagram-caption" x={360} y={152} textAnchor="middle">
        Concept only. Untested. Not a released treatment train.
      </text>
    </svg>
  );
}

function DiagramBox({
  x,
  y,
  w,
  h,
  label,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub: string;
}) {
  return (
    <g>
      <rect className="diagram-box" x={x} y={y} width={w} height={h} rx={10} />
      <text className="diagram-label" x={x + w / 2} y={y + 28} textAnchor="middle">
        {label}
      </text>
      <text className="diagram-sub" x={x + w / 2} y={y + 48} textAnchor="middle">
        {sub}
      </text>
    </g>
  );
}

function DiagramArrow({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  return (
    <g>
      <line className="diagram-line" x1={x1} y1={y1} x2={x2 - 6} y2={y2} />
      <polygon
        className="diagram-arrow"
        points={`${x2 - 8},${y2 - 4} ${x2},${y2} ${x2 - 8},${y2 + 4}`}
      />
    </g>
  );
}
