import { ditsHistoryPaper } from "@/lib/papers/dits-history";
import { ditsMediaPaper } from "@/lib/papers/dits-media";
import { producerPaper } from "@/lib/papers/producer";
import { subfieldPaper } from "@/lib/papers/subfield";
import type { Paper, PaperDomain, PaperStatus } from "@/lib/papers/types";

export const papers: Paper[] = [
  ditsMediaPaper,
  ditsHistoryPaper,
  producerPaper,
  subfieldPaper,
];

export const paperDomains: PaperDomain[] = ["Dits", "Producer", "Subfield"];

export const paperStatuses: PaperStatus[] = [
  "Experimental Research Record",
  "Empirical Benchmark Report",
  "System Description & Agenda",
  "Design & Status Note",
];

export function getPaper(slug: string): Paper | undefined {
  return papers.find((paper) => paper.slug === slug);
}

export function paperPath(paper: Paper): string {
  return `/papers/${paper.slug}`;
}

export function papersForDomain(domain: PaperDomain): Paper[] {
  return papers.filter((paper) => paper.domain === domain);
}
