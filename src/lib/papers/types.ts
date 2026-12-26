export type PaperLink = {
  label: string;
  href: string;
};

export type PaperTable = {
  caption: string;
  columns: string[];
  rows: string[][];
  note?: string;
};

export type PaperBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string }
  | { type: "table"; table: PaperTable }
  | {
      type: "diagram";
      id: PaperDiagramId;
      caption: string;
      figure: string;
    };

export type PaperDiagramId =
  | "producer-plan"
  | "dits-pipeline"
  | "dits-recipe"
  | "subfield-flow"
  | "dits-mp4-cutaway"
  | "dits-chunk-dag"
  | "dits-throughput"
  | "dits-store-growth"
  | "dits-http-budget"
  | "dits-media-stepper"
  | "producer-studio"
  | "producer-stepper"
  | "subfield-cutaway"
  | "subfield-stepper";

export type PaperSection = {
  id: string;
  title: string;
  blocks: PaperBlock[];
};

export type PaperStatus =
  | "System Description & Agenda"
  | "Empirical Benchmark Report"
  | "Experimental Research Record"
  | "Design & Status Note";

export type PaperDomain = "Producer" | "Dits" | "Subfield";

export type Paper = {
  slug: string;
  id: string;
  title: string;
  shortTitle: string;
  status: PaperStatus;
  domain: PaperDomain;
  recordDate: string;
  recordDateLabel: string;
  authors: string[];
  affiliationNote: string;
  license?: string;
  summary: string;
  links: PaperLink[];
  sections: PaperSection[];
  citationPlain: string;
  citationBibtex: string;
};
