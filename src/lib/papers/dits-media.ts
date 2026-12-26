import type { Paper } from "@/lib/papers/types";

export const ditsMediaPaper: Paper = {
  slug: "dits-structure-aware-media-versions",
  id: "WI-2026-D02",
  title:
    "Short verified instructions for exact media versions: prepared streams, verified byte recipes, and receiver-driven updates in Dits",
  shortTitle: "Dits structure-aware media versions",
  status: "Experimental Research Record",
  domain: "Dits",
  recordDate: "2026-12-26",
  recordDateLabel: "26 December 2026",
  authors: ["Byron Wade", "Wade's Inc."],
  affiliationNote:
    "Independent open-source record. No academic affiliation, institutional partnership, grant, or peer review is claimed.",
  license: "Apache-2.0 OR MIT",
  summary:
    "Experimental Dits work on rebuilding exact media versions from short verified instructions. Includes the recorded wins and the negative results.",
  links: [
    {
      label: "Research record",
      href: "https://github.com/byronwade/dits.byronwade.com/blob/main/benchmarks/media/evidence/Research-record.md",
    },
    {
      label: "Evidence archive",
      href: "https://github.com/byronwade/dits.byronwade.com/blob/main/benchmarks/media/evidence/Dits-evidence-checkpoint.zip",
    },
    {
      label: "ADRs",
      href: "https://github.com/byronwade/dits.byronwade.com/tree/main/docs/adr",
    },
    { label: "Live site", href: "https://dits.byronwade.com/" },
    {
      label: "Public repository",
      href: "https://github.com/byronwade/dits.byronwade.com",
    },
  ],
  citationPlain:
    "Wade, B. (2026). Short verified instructions for exact media versions: prepared streams, verified byte recipes, and receiver-driven updates in Dits. Wade's Inc. Record WI-2026-D02. Experimental research record, 26 December 2026.",
  citationBibtex: `@techreport{wade2026ditsmedia,
  author = {Wade, Byron},
  title = {Short verified instructions for exact media versions: prepared streams, verified byte recipes, and receiver-driven updates in Dits},
  institution = {Wade's Inc.},
  year = {2026},
  number = {WI-2026-D02},
  note = {Experimental research record dated 26 December 2026. No world-priority claim.}
}`,
  sections: [
    {
      id: "abstract",
      title: "Abstract",
      blocks: [
        {
          type: "p",
          text: "This record reports experimental Dits work on structure-aware media versions: a receiver that already holds a source rebuilds exact file versions from short verified instructions. The record highlights two findings. First, a standard video decoder can carry out a global brightness edit from a shared instruction inside a prepared MP4. Second, a receiver that already has the source can rebuild file versions from short verified instructions even when nearly half a trillion stored byte positions would differ in a rendered copy.",
        },
        {
          type: "p",
          text: "The experiments are source-build evidence on synthetic or public fixtures, on one shared Linux host, and include negative results. There is prior work on delta transfer, content addressing, non-destructive editing, transforms in the compressed domain, and weighted prediction. The record states that there is no evidence sufficient to claim world priority. The experiments test the specific implementations in Dits.",
        },
      ],
    },
    {
      id: "problem",
      title: "Problem statement",
      blocks: [
        {
          type: "p",
          text: "A rendered media edit can change a very large number of stored bytes even when the instruction that describes the edit is short. If both parties already hold the source, a receiver can rebuild an exact result from a verified recipe instead of transferring a full new payload. That path only works when the output has useful structure relative to the source. Re-encoding may still require a full new payload.",
        },
        {
          type: "note",
          text: "Status: Experimental. Source branch codex/exact-media-edits on top of 5e6e943481c21644c6af22b86d9b114161a4fb46. Record time: 26 December 2026, 04:42 UTC.",
        },
      ],
    },
    {
      id: "architecture",
      title: "System architecture and methodology",
      blocks: [
        {
          type: "p",
          text: "Verified byte recipes, ADR 0005, experimental and accepted 2026-12-25, keep an immutable source and describe an exact result. Readers validate sizes, limits, and the full file digest. A small edit is possible only when the output has useful structure relative to the source.",
        },
        {
          type: "diagram",
          id: "dits-mp4-cutaway",
          figure: "FIG. 01",
          caption:
            "Prepared MP4 cutaway: a 98-byte recipe packet enters a decoder pipeline to reconstruct a global brightness edit without rewriting 500 GB. The receiver already held the source.",
        },
        {
          type: "diagram",
          id: "dits-media-stepper",
          figure: "FIG. 02",
          caption:
            "Interactive path for the recorded +17 edit: source held, recipe arrives, decoder applies, exact result. Experimental.",
        },
        {
          type: "diagram",
          id: "dits-recipe",
          figure: "FIG. 03",
          caption:
            "Recorded comparison for the 1 TB raw movie +17 test: 500,000,000,000 changed media bytes and a 98-byte instruction. The receiver already held the source.",
        },
        {
          type: "p",
          text: "A prepared stream stores a private source picture for each display time. The next picture has no new image residual; it uses the decoder's weighted prediction to display the previous source with the selected offset. In one variant every source is intra-coded and the disposable display picture occupies the same position after every source. The MP4 sample table can refer to exactly one copy of that display packet many times, and changing its fixed-width field changes the output of all references.",
        },
        {
          type: "ul",
          items: [
            "ADR 0006: bounded in-place working-file updates with journaling.",
            "ADR 0007: receiver-driven branch transfer. A peer never controls a receiver-side path.",
            "ADR 0008: local verification trees so a small correction need not reread the whole source.",
            "ADR 0009: independently addressable prediction errors.",
            "ADR 0010: a frame-addressable ProRes DC operation.",
            "ADR 0011: reusing a recorded size table to address variable-length records.",
            "ADR 0012: history search bounded to the current checkout.",
            "ADR 0013: preserving an entropy-coded suffix when a prefix changes.",
            "ADR 0014: reading reversed fixed-width samples without a copy table.",
          ],
        },
        {
          type: "p",
          text: "Independent checks named in the record: a separate Python implementation using NumPy and BLAKE3 calculated expected outputs; two FFmpeg versions and a libde265 elementary-stream check agreed with expected samples.",
        },
        {
          type: "p",
          text: "Environment: shared Linux x86-64 host, Intel Xeon Platinum 8573C, four-CPU quota, 16 GiB memory limit, about 32 GiB total writable storage. CPU encoding, local peers, synthetic or public fixtures. No GPU results or production-network performance are claimed. No user media was uploaded. Timings include concurrent work. Measurements are source-build evidence, without a durability or compatibility guarantee. The recorded-media matrix summary records dits 0.1.5, rustc 1.101.0, FFmpeg n9.0.2, Python 3.12.14, Linux 6.18.64 x86_64.",
        },
      ],
    },
    {
      id: "measurements",
      title: "Verified measurements",
      blocks: [
        {
          type: "p",
          text: "Each transfer counts a successful update with an existing base. HTTP includes both directions and headers at the application layer on loopback. Object bodies include version metadata. Bytes are decimal unless marked GiB.",
        },
        {
          type: "table",
          table: {
            caption:
              "Recorded transfer table from the 26 December 2026 research record.",
            columns: [
              "Test",
              "Changed media bytes",
              "Instruction",
              "New objects",
              "HTTP",
            ],
            rows: [
              ["1 TB raw movie, +17", "500,000,000,000", "98", "2,503", "3,576"],
              [
                "1 TB raw movie, seven lighting keys",
                "489,183,694,421",
                "275",
                "2,698",
                "3,775",
              ],
              [
                "27-frame prepared HEVC, one shared control",
                "3",
                "91",
                "2,523",
                "3,597",
              ],
              [
                "Four distinct 3840 x 2048 HEVC frames, 31 MB file",
                "3",
                "90",
                "2,513",
                "3,586",
              ],
            ],
            note: "Experimental. Source-build evidence on one shared Linux host.",
          },
        },
        {
          type: "diagram",
          id: "dits-http-budget",
          figure: "FIG. 04",
          caption:
            "256 sequential local changes: 920,234 HTTP bytes and 29,184 recipe bytes after both repositories were primed. Median edit 0.426 seconds; median sync 0.726 seconds.",
        },
        {
          type: "ul",
          items: [
            "The 1 TB raw movie has 500,000 frames drawn from a loop of 16 source frames, from a 1,000 x 1,000 YUV422p source generated by FFmpeg. The changing-light test graded the luma plane with four corner values interpolated over space and seven keys in time.",
            "The peer replayed all 1,000,000,000,000 logical bytes, taking 2,029.83 seconds under concurrent workloads, and passed 169 range probes. Both working masters remained untouched. A second sync copied zero objects and exchanged 297 bytes of HTTP control traffic.",
            "HEVC tests measure changes after preparation. In the first pilot, ordinary interleaving used 178,869 bytes and needed 81 changed bytes for +17. Sharing a control per group position used 178,584 bytes and needed 36 changed bytes. The single-control layout used 349,001 bytes; its initial file was substantially larger.",
            "The 4K pilot used 4 frames made from horizontal strips of three Xiph camera clips and seeded noise. The in-place writer and its undo each wrote three bytes and used a separate 171-byte journal.",
            "256 sequential local changes on a 1 TB movie exchanged 920,234 HTTP bytes in total for the 256 updates after both repositories were primed. The 256 recipes totaled 29,184 bytes. Median edit 0.426 seconds; median sync 0.726 seconds. These edits affected ranges in the last 32 MB of the movie. A final full peer replay passed. An initial 1 TB verification index occupied 15,258,768 bytes per copy.",
            "A fully allocated 4 GiB raw clip with 1,024 distinct frames needed a 101-byte instruction. Updating the ordinary file wrote 2,147,483,648 bytes and preserved its inode. Keeping the result virtual avoids this write.",
            "A sparse 6 GB MP4 held three 4K frames with a control at byte 5,999,999,802. Brightening and undo wrote three bytes each; darkening and undo wrote two each. Both FFmpeg versions agreed at every step. The file allocated only 22,220,800 bytes.",
            "475 recorded-media cases passed across the public camera, photo, speech, and 3D input cohort. Counts include different workflows for some target files. Success means the required byte checks passed. Some cases required substantial new payload. The summary records 475 passes, elapsed 6,963.959 seconds, complete.",
          ],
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
            "Time-based seeks failed in early raw/Y4M tests.",
            "The FUSE mount failed because the host denied the operation.",
            "The first 4K transfer test miscounted verification nodes; it passed after the test included internal nodes.",
            "Arbitrary independent encodes can have almost no reusable bytes. A short recipe needs structure shared by both parties. A first transfer still needs the source, and decoding, verification, or producing a conventional export can cost a full pass.",
            "The approach requires compatible decoders and seekable MP4 readers. Repeated references cause reads to jump around the file. A forward-ordered virtual MP4 for playback has different container bytes. Preparing a new file takes time and space.",
            "The current preparation path is for the video track alone. Keep audio, subtitles, metadata, and original picture streams in the original master.",
            "The full-length compressed 1 TB tests were still in progress at the checkpoint.",
            "These experiments do not replace imported masters, define a universal decoded-frame identity, or make arbitrary independent encodes byte-deduplicable.",
            "Source peers advertise recipe generation 10; older readers can reject newer operations.",
          ],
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
            "Research record: https://github.com/byronwade/dits.byronwade.com/blob/main/benchmarks/media/evidence/Research-record.md",
            "Evidence archive: https://github.com/byronwade/dits.byronwade.com/blob/main/benchmarks/media/evidence/Dits-evidence-checkpoint.zip",
            "ADRs: https://github.com/byronwade/dits.byronwade.com/tree/main/docs/adr",
            "Public repository: https://github.com/byronwade/dits.byronwade.com",
            "Live site: https://dits.byronwade.com/",
          ],
        },
      ],
    },
  ],
};
