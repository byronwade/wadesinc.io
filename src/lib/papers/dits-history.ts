import type { Paper } from "@/lib/papers/types";

export const ditsHistoryPaper: Paper = {
  slug: "dits-exact-local-history",
  id: "WI-2026-D01",
  title:
    "Exact local history for large media: content-defined chunking, content-addressed storage, and hybrid text and binary version control in Dits",
  shortTitle: "Dits exact local history",
  status: "Empirical Benchmark Report",
  domain: "Dits",
  recordDate: "2026-12-26",
  recordDateLabel: "26 December 2026",
  authors: ["Byron Wade", "Wade's Inc."],
  affiliationNote:
    "Independent open-source report. No academic affiliation, institutional partnership, grant, or peer review is claimed.",
  license: "Apache-2.0 OR MIT",
  summary:
    "Local Dits engine, integrity checks, and checked-in benchmark evidence, including the recorded negative results.",
  links: [
    {
      label: "Research agenda",
      href: "https://github.com/byronwade/dits.byronwade.com/blob/main/RESEARCH.md",
    },
    {
      label: "Status",
      href: "https://github.com/byronwade/dits.byronwade.com/blob/main/docs/STATUS.md",
    },
    {
      label: "Citation",
      href: "https://github.com/byronwade/dits.byronwade.com/blob/main/CITATION.cff",
    },
    { label: "Live site", href: "https://dits.byronwade.com/" },
    {
      label: "Public repository",
      href: "https://github.com/byronwade/dits.byronwade.com",
    },
    { label: "Package", href: "https://www.npmjs.com/package/@byronwade/dits" },
  ],
  citationPlain:
    "Wade, B. (2026). Exact local history for large media: content-defined chunking, content-addressed storage, and hybrid text and binary version control in Dits. Wade's Inc. Record WI-2026-D01. Empirical benchmark report, status checkpoint 26 December 2026.",
  citationBibtex: `@techreport{wade2026ditshistory,
  author = {Wade, Byron},
  title = {Exact local history for large media: content-defined chunking, content-addressed storage, and hybrid text and binary version control in Dits},
  institution = {Wade's Inc.},
  year = {2026},
  number = {WI-2026-D01},
  note = {Empirical benchmark report. Figures are tied to named commits, machines, and fixtures.}
}`,
  sections: [
    {
      id: "abstract",
      title: "Abstract",
      blocks: [
        {
          type: "p",
          text: "Dits gives projects that mix source code with large binary and media assets Git-shaped local history. Supported text workflows are stored through embedded Git objects (libgit2). Large binary content is split with FastCDC content-defined chunking and stored as immutable objects addressed by BLAKE3 hashes; unchanged chunks are reused across revisions, and objects are verified against their content-derived identifiers when read.",
        },
        {
          type: "p",
          text: "This report describes that local engine, its integrity checks, its stated limits, and checked-in benchmark evidence recorded for specific commits, machines, and fixtures. The longer-term goal is an open creative history that connects an exact master to the edits, dependencies, tools, settings, and derived renditions that produced a result, and that another implementation can verify; that graph is design work. RESEARCH.md carries the maturity label Design.",
        },
      ],
    },
    {
      id: "problem",
      title: "Problem statement",
      blocks: [
        {
          type: "p",
          text: "Git is excellent at code and poor at big binary files. Every time a multi-gigabyte file changes, Git stores another whole copy, and Git LFS moves that problem to a separate store with pointer files, bandwidth quotas, and file locking. Creative teams often end up with folders named final_v7_really_final. Target files named by the README include video and film, 3D and games, design files, and machine-learning datasets and checkpoints.",
        },
        {
          type: "note",
          text: "Alpha, version 0.1.5. docs/STATUS.md source checkpoint 2026-12-26. Dual-licensed Apache-2.0 OR MIT.",
        },
      ],
    },
    {
      id: "architecture",
      title: "System architecture and methodology",
      blocks: [
        {
          type: "diagram",
          id: "dits-chunk-dag",
          figure: "FIG. 01",
          caption:
            "Variable-size FastCDC content-defined chunk strata feeding a BLAKE3 Merkle DAG, with embedded Git objects for text.",
        },
        {
          type: "diagram",
          id: "dits-pipeline",
          figure: "FIG. 02",
          caption:
            "Local Dits path: FastCDC chunking, BLAKE3 content IDs, manifests for binary content, and embedded Git objects for text.",
        },
        {
          type: "ol",
          items: [
            "Chunk. FastCDC content-defined chunking splits each large binary file at boundaries determined by the content. When bytes are inserted or changed in one place, boundaries elsewhere stay the same, so unchanged regions still produce the same chunks.",
            "Address. Each chunk is hashed with BLAKE3. Identical chunks are stored once and reads can be verified.",
            "Record. A commit records a manifest of the chunks that make up each file, plus embedded Git objects for text. Checking out a commit rebuilds each file byte for byte from its chunks.",
            "Work locally. The repository lives in a .dits directory; commands follow the Git shape; everything runs offline.",
          ],
        },
        {
          type: "p",
          text: "Workspace boundary, ADR 0001, accepted 2026-07-16: the root workspace builds packages/dits-core and apps/cli. packages/dits-wasm is a standalone wrapper for the web playground. A former hosted/backend crate workspace is quarantined under legacy/backend-crates and is Historical.",
        },
        {
          type: "p",
          text: "Current storage and integrity, from docs/STATUS.md: FastCDC chunking and BLAKE3 content IDs; streaming FastCDC ingest for large binary files; source size and mtime mutation checks around ingest; atomic index publication; deduplication of byte-identical chunks; digest verification on object read and byte-exact reconstruction tests; read-only fsck; local freeze and thaw, metadata, dependency, ignore, and audit facilities.",
        },
        {
          type: "p",
          text: "Identity model, ADR 0002, status Proposed, 2026-07-16: exact original and rendition bytes stay immutable CAS objects; media structure objects describe container and sample relationships; decoded frame and audio identities use an explicit canonical decode profile; semantic edit graphs record non-destructive operations; perceptual features are search indexes, not object IDs; provenance claims are separate signed objects or external C2PA manifests, not implied by commit metadata. Dits separates encoded bytes, canonical decoded media, and perceptual similarity, and does not currently inject self-describing provenance into arbitrary media containers.",
        },
        {
          type: "p",
          text: "Compatibility, ADR 0003, accepted 2026-07-16: manifest objects are the exact UTF-8 bytes of Manifest::to_json(), and their BLAKE3 digest is their identity; the reader accepts that JSON representation only.",
        },
      ],
    },
    {
      id: "measurements",
      title: "Verified measurements",
      blocks: [
        {
          type: "p",
          text: "Engine and bounded local repository timings, benchmarks/latest.json: recorded 2026-08-04 03:21 UTC, which is 2026-08-03 11:21 PM ET, commit 15a8bda241041a1c6a88f35e693404cadbf8dac9, Linux x64, Intel(R) Xeon(R) Processor, Node v22.14.0, rustc 1.97.1. The Dits site shows the BLAKE3, FastCDC streaming, and add+commit+checkout figures and says they do not establish media-scale, peak-memory, or network performance.",
        },
        {
          type: "table",
          table: {
            caption:
              "Engine and bounded local repository timings from benchmarks/latest.json.",
            columns: ["Measurement", "Value", "Iterations"],
            rows: [
              ["BLAKE3 hash (1 MiB)", "6,713.14 MB/s", "200"],
              ["SHA-256 hash (1 MiB)", "1,621.87 MB/s", "100"],
              ["FastCDC chunk (32 MiB)", "1,086.61 MB/s", "5"],
              ["FastCDC stream (32 MiB)", "1,102.98 MB/s", "5"],
              ["add 32 MiB binary (streaming)", "213.21 ms", "3"],
              ["commit after 32 MiB add", "3.10 ms", "3"],
              ["checkout 32 MiB binary", "22.47 ms", "3"],
              ["add+commit+checkout 32 MiB", "238.78 ms", "3"],
              ["add 32 MiB binary throughput", "150.09 MB/s", "3"],
              ["re-add append-ish 33 MiB edit", "42.09 ms", "1"],
              ["append-ish edit new chunks", "5 chunks", "1"],
              ["append-ish edit dedup chunks", "428 chunks", "1"],
            ],
            note: "Observations for a specific commit, machine, and fixture. Not production-scale, network, memory, or universal storage-savings claims.",
          },
        },
        {
          type: "diagram",
          id: "dits-throughput",
          figure: "FIG. 03",
          caption:
            "Recorded engine throughput: BLAKE3 6,713.14 MB/s and FastCDC stream 1,102.98 MB/s, beside SHA-256 and FastCDC chunk timings from the same file.",
        },
        {
          type: "p",
          text: "Comparative store growth, benchmarks/comparative/latest.json: showcase profile, generated 2026-06-03, commit d022ba3ff92bfd5c24f3ae102d5a89c94458bcc0, machine darwin arm64 Apple M2 Pro. Metric: bytes a tool adds to its store when committing version 2 on top of stored version 1, measured by du. Comparators: git-lfs, restic, borg, xdelta3. The comparative README says the workloads where Dits loses, reexport and grade-all, are shown as first-class content.",
        },
        {
          type: "table",
          table: {
            caption:
              "Comparative store growth, including the recorded 0% dedup cases.",
            columns: [
              "Workload",
              "Tool",
              "Dataset bytes",
              "Stored bytes",
              "dedup %",
            ],
            rows: [
              ["Re-export a finished clip (ProRes)", "git-lfs", "35,991,573", "35,992,164", "0"],
              ["Re-export", "restic", "35,991,573", "29,549,186", "17.9"],
              ["Re-export", "borg", "35,991,573", "30,724,367", "14.6"],
              ["Re-export", "xdelta3", "35,991,573", "28,312,800", "21.3"],
              ["Re-export", "dits-generic", "35,991,573", "36,266,479", "0"],
              ["Metadata change (H.264)", "restic", "14,302,703", "3,596,831", "74.9"],
              ["Metadata change", "borg", "14,302,703", "5,131,954", "64.1"],
              ["Metadata change", "xdelta3", "14,302,703", "298", "100"],
              ["Metadata change", "dits-generic", "14,302,703", "176,014", "98.8"],
              ["Re-color a few frames (FACR, synthetic)", "dits-facr", "0 (as recorded)", "not recorded", "98.3"],
              ["Edit 2 s of an HLS stream (synthetic)", "dits-facr", "0 (as recorded)", "804,454", "77.2"],
              ["Non-destructive trim (H.264)", "dits-facr", "14,302,667", "0", "100"],
              ["Non-destructive photo edit (PNG)", "dits-facr", "96,648", "0", "100"],
              ["Whole-clip color grade (H.264)", "restic", "15,100,325", "15,105,397", "0"],
              ["Whole-clip color grade", "dits-generic", "15,100,325", "15,223,852", "0"],
            ],
            note: "FACR is Experimental. dits-facr rows are experimental. Fixtures are deterministic FFmpeg-generated media; FFmpeg is not bit-reproducible across versions.",
          },
        },
        {
          type: "diagram",
          id: "dits-store-growth",
          figure: "FIG. 04",
          caption:
            "Store growth against git-lfs, restic, borg, and xdelta3 where those tools were recorded. Re-export and whole-clip grade both show 0% dedup for dits-generic.",
        },
        {
          type: "p",
          text: "Showcase cumulative series, 15 localized edits to one lossless clip, total store bytes after edit 1 and after edit 15: dits-facr 6,235,414 to 8,368,433; git-lfs 4,111,565 to 59,218,260; restic 3,854,812 to 52,913,317.",
        },
        {
          type: "p",
          text: "Showcase scaling series, same localized edit on growing clips, dedup %: dits-facr 72.8 (971,733 bytes), 86.8 (2,004,873), 93.5 (4,068,908), 96.8 (8,147,215); restic 5.3, 35.8, 52.4, 82.6 on the same sizes.",
        },
        {
          type: "p",
          text: "Linux CI refresh, benchmarks/comparative/ci-latest.json: 2026-08-04, commit 124ca7b7ce00c3b099198d649ff15ad61672af48, Linux x64 Intel Xeon; restic, borg, and xdelta3 recorded as not available. dits-generic: re-export dedup 0; metadata dedup 98.7; whole-clip grade dedup 0. dits-facr: re-color 98.3; stream 78.5; trim 100; photo 100.",
        },
        {
          type: "note",
          text: "How much a commit saves depends on the edit. Inserting, trimming, or changing part of an otherwise identical file usually reuses most chunks; re-encoding, recompressing, or exporting again can change most or all bytes, and then most chunks are new.",
        },
      ],
    },
    {
      id: "limitations",
      title: "Limitations and open questions",
      blocks: [
        {
          type: "ul",
          items: [
            "Not current: network push, the separate fetch command, and network clone; P2P; hosted DitsHub, REST APIs, webhooks, managed storage, public SDKs; packfiles, multi-pack indexing, public bundle format, independent readers; the full semantic edit, rendition, and provenance graph.",
            "One-way receive from trusted local or HTTP(S) sources is experimental and needs a matching source build.",
            "Destructive GC is disabled; dits gc --dry-run only reports.",
            "restore --ours/--theirs fails closed; merge-conflict resolution is not implemented.",
            "Local clone copies committed object, ref, and config state only.",
            "Text and MP4-specialized ingest may still buffer whole files; streaming covers classified large binary files at or above 1 MiB.",
            "Loose object storage is not appropriate for very high object counts until packfiles and indexes exist.",
            "Exact format support is bounded by the current corpus; no universal MP4/MOV/media support claim is valid.",
            "Public repository encoding and cross-version compatibility are not yet a stable third-party contract.",
            "The early repository-encryption experiment is disabled; convergent encryption leaks content equality.",
            "dits serve has no authentication or authorization; it binds to 127.0.0.1 by default and must not be exposed to the public Internet.",
            "Local locks and audit records are not multi-user authorization.",
            "Published v0.1.5 npm artifact contains darwin-arm64 and win32-x64 binaries only.",
            "Alpha software: evaluate on disposable or independently backed-up projects.",
          ],
        },
        {
          type: "p",
          text: "Open research questions from RESEARCH.md include how well FastCDC reuses chunks across real revisions, whether a stored history can prove which exact bytes were recorded, hybrid text and binary history, structure-aware media versions, reproducible evaluation, and safety before collaboration, hosting, or encryption. Current integrity checks establish integrity of recorded bytes, not who created a file, whether a render is faithful, or whether content was generated by a model.",
        },
      ],
    },
    {
      id: "references",
      title: "References and public links",
      blocks: [
        {
          type: "ul",
          items: [
            "Repository: https://github.com/byronwade/dits.byronwade.com",
            "Research agenda: https://github.com/byronwade/dits.byronwade.com/blob/main/RESEARCH.md",
            "Status: https://github.com/byronwade/dits.byronwade.com/blob/main/docs/STATUS.md",
            "Citation: https://github.com/byronwade/dits.byronwade.com/blob/main/CITATION.cff",
            "Website: https://dits.byronwade.com/",
            "Package: https://www.npmjs.com/package/@byronwade/dits",
          ],
        },
      ],
    },
  ],
};
