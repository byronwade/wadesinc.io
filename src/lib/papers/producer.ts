import type { Paper } from "@/lib/papers/types";

export const producerPaper: Paper = {
  slug: "producer-checkable-ai-actions",
  id: "WI-2026-P01",
  title:
    "Checkable AI actions in a local-first studio: a research agenda and system description for AI-assisted filmmaking with Producer",
  shortTitle: "Producer checkable AI actions",
  status: "System Description & Agenda",
  domain: "Producer",
  recordDate: "2026-12-25",
  recordDateLabel: "25 December 2026",
  authors: ["Byron Wade", "Wade's Inc."],
  affiliationNote:
    "Independent open-source description. No academic affiliation, institutional partnership, grant, or peer review is claimed.",
  license: "GPL-2.0",
  summary:
    "System description and research agenda for Producer. No benchmark results, user studies, or outside evaluations have been published.",
  links: [
    { label: "Live site", href: "https://producer.byronwade.com" },
    {
      label: "Public repository",
      href: "https://github.com/byronwade/producer.byronwade.com",
    },
    {
      label: "Research agenda",
      href: "https://github.com/byronwade/producer.byronwade.com/blob/main/RESEARCH.md",
    },
    {
      label: "Citation",
      href: "https://github.com/byronwade/producer.byronwade.com/blob/main/CITATION.cff",
    },
    {
      label: "Release",
      href: "https://github.com/byronwade/producer.byronwade.com/releases/latest",
    },
    { label: "Leaks & Logic", href: "https://leaksandlogic.com/" },
  ],
  citationPlain:
    "Wade, B. (2026). Checkable AI actions in a local-first studio: a research agenda and system description for AI-assisted filmmaking with Producer. Wade's Inc. Record WI-2026-P01. System description and agenda. Release 1.0.1 dated 25 December 2026. No benchmark results published.",
  citationBibtex: `@techreport{wade2026producer,
  author = {Wade, Byron},
  title = {Checkable AI actions in a local-first studio: a research agenda and system description for AI-assisted filmmaking with Producer},
  institution = {Wade's Inc.},
  year = {2026},
  number = {WI-2026-P01},
  note = {System description and research agenda. No benchmark results, user studies, or outside evaluations have been published.}
}`,
  sections: [
    {
      id: "abstract",
      title: "Abstract",
      blocks: [
        {
          type: "p",
          text: "Producer is an open-source, local-first desktop studio for Windows that combines scene-based live production on libobs, recording, and a movie timeline, with an AI assistant that acts through explicit, checkable actions. The assistant returns a typed plan of editor actions, and only the editor dispatches that plan, in order, after checking that the project, Program output, and intended layer are still current. Offline Rust media tools measure and suggest while the person decides, and applied changes land as one undoable step.",
        },
        {
          type: "p",
          text: "This paper describes the system's architecture, the boundary between the shipped release and experimental research code, and the research questions the project is built to study: long-horizon agentic video editing, deterministic timeline verification, token-efficient multimodal orchestration, real-time multi-camera production, and human control and disclosure. No benchmark results, user studies, or outside evaluations have been published for Producer.",
        },
        {
          type: "note",
          text: "Producer RESEARCH.md says the document is a plan and a description of the open-source system. It does not report benchmark results, user studies, or outside evaluations, because none have been published for this project. The README repeats that no benchmark results are claimed.",
        },
      ],
    },
    {
      id: "problem",
      title: "Problem statement",
      blocks: [
        {
          type: "p",
          text: "Most video work is hours of raw material: A-camera and B-camera on one interview, a voice track, a screen recording, retakes, long pauses. Turning it into a tight cut means scrubbing a timeline, trimming silence, lining up cameras, writing captions, checking loudness, and exporting several versions. Cloud editors require uploading the footage first, and many AI video tools return a finished file without showing what they changed or why. An AI assistant for this work has to act over many steps, use tools that change real media, and leave a result a person can check.",
        },
        {
          type: "p",
          text: "The public site says Producer was built for fun and for the YouTube channel Leaks & Logic. Latest published release: 1.0.1 for Windows. CITATION.cff gives version 1.0.1, date-released 2026-12-25. main is workspace version 1.1.0-preview.2 and is newer than the 1.0.1 package. License: GNU GPL v2.0; the Rust crates declare GPL-2.0-or-later; libobs is GPL-2.0-or-later.",
        },
      ],
    },
    {
      id: "architecture",
      title: "System architecture and methodology",
      blocks: [
        {
          type: "diagram",
          id: "producer-studio",
          figure: "FIG. 01",
          caption:
            "Broadcast studio control surface and multi-layer timeline schematic with the typed-plan gate: AI Plan, Current-State Guard, Deterministic Editor Apply, Program Output. The public site says 1.0.1 has no editing timeline yet.",
        },
        {
          type: "diagram",
          id: "producer-stepper",
          figure: "FIG. 02",
          caption:
            "Interactive typed-plan gate. Only the editor dispatches a current plan, in order. No benchmark results have been published.",
        },
        {
          type: "diagram",
          id: "producer-plan",
          figure: "FIG. 03",
          caption:
            "Typed-plan verification loop: the assistant returns a plan, the editor checks that the project, Program output, and intended layer are still current, then dispatches in order.",
        },
        {
          type: "p",
          text: "One workspace. Live production runs on libobs and records to files on the PC. The movie timeline is separate from the live Program output. The timeline accepts common video, audio, and image formats, plus project files such as Premiere Pro projects, FCPXML, and XML. A clip remembers its file, start, length, position, and effects. The public site states that today's 1.0.1 looks different and has no editing timeline, captions, or 3D yet, and labels Cut it together as In testing. The README lists an Edit room in 1.0.1 and describes the movie timeline. This paper does not claim a timeline in 1.0.1.",
        },
        {
          type: "p",
          text: "Assistant interface. The AI command bar and the local MCP server control scenes, sources, filters, and audio through named tools. For editor changes, the model returns a typed plan; the editor checks and dispatches it. Only the editor dispatches it, in order, after checking that the project, Program output, and intended layer are still current.",
        },
        {
          type: "p",
          text: "Offline media tools. Studio runs bundled Rust tools in a private folder for each job: Find cuts, Check this file, Make versions, Make captions, Cut the movie by its words, and Tighten pauses. Each tool only reads its source and writes inside its own output folder. Exports and review copies are made on the machine. Nothing in the editing workflow publishes a file. Removing a clip from the timeline leaves its original file on disk.",
        },
        {
          type: "ul",
          items: [
            "Root Rust workspace: crates/studio-app, crates/obs-bridge, crates/libobs-sys, crates/producer-mcp, studio-ui.",
            "Standalone media tool crates that Studio runs: media-core, media-tools, media-deliver, media-transcript, media-captions, media-textedit.",
            "34 standalone experimental crates, not members of the root workspace and not connected to the app.",
          ],
        },
        {
          type: "p",
          text: "Real-time engineering notes from docs/ENGINEERING-v1.md are a design description. That file reports no measurements. The real-time callback never waits on the encoder or network. One latest-frame slot bounds latency. A 600 ms grace window holds the last good frame during source or filter changes; brief black gaps are suppressed for at most 150 ms during normal capture. Frame timestamps use a monotonic session clock. Audio uses adaptive buffering capped at 200 ms when supported. av_sync_offset_ms is configured compensation, not an estimate of measured A/V drift. Studio cancels active AI turns when the stream disconnects or the app closes; runtime reads poll cancellation every 100 ms and keep a 120-second turn deadline.",
        },
        {
          type: "p",
          text: "Human control through connected apps: a client pairs with a six-character comparison approved in Studio. Permission levels are View only; Review each edit; and Allow direct edits, while creating or nesting a scene, changing shared or non-graphic layers, changing animation tracks or shared 3D models, removing timeline clips, invoking Blender, and remote undo still require review. A reviewed proposal lists the destination and changed properties; the operator chooses Allow once or Decline. Disconnect revokes the grant.",
        },
        {
          type: "p",
          text: "Verified capabilities listed for published 1.0.1 in the README: Studio rooms Inputs, Edit, Live, Color, Audio, and Deliver; customizable UI; live video and WASAPI audio; AI command bar and local MCP server; portable Windows bundle Producer-v1.0.1-win64.zip with the OBS runtime included. The public-site statement about the 1.0.1 editing timeline remains the controlling limit for that claim.",
        },
        {
          type: "p",
          text: "On main beyond 1.0.1, unreleased: redesigned window with inputs and layers grouped under Scenes, and Editing and Live sharing the header switcher; captions and word editing; accounts; working together; scene changes; assistant changes.",
        },
      ],
    },
    {
      id: "measurements",
      title: "Verified measurements",
      blocks: [
        {
          type: "note",
          text: "No benchmark results, user studies, or outside evaluations have been published for Producer. This section records that absence. It does not invent a table.",
        },
        {
          type: "p",
          text: "Proposed evaluation methodology from RESEARCH.md, with no results published yet: fixed inputs that can be shared legally; task sets with a starting project, an instruction, and an acceptable result; deterministic checks first; human review where quality is judgment; record the setup; report failures; link any future result to the commit, inputs, and scripts that produced it.",
        },
        {
          type: "p",
          text: "Research questions: long-horizon agentic video editing; deterministic timeline verification; token-efficient multimodal orchestration; real-time multi-camera production; human control and disclosure.",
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
            "No published benchmarks, user studies, or outside evaluations.",
            "The public site says 1.0.1 has no editing timeline, captions, or 3D yet. This paper does not claim a timeline in 1.0.1.",
            "Windows WebView2 is required for the native UI.",
            "AI features require the native Codex runtime and a ChatGPT account.",
            "Processing presets need a separate Producer engine with its own Python, not part of the bundle.",
            "Exports need Python and FFmpeg, and 9 GB of free space on the Studio drive. An export stops after 10 minutes, so a long video may not finish.",
            "Studio cannot show web pages as a source.",
            "Streaming was only tried with stand-in services on the PC that Studio was made on, not with YouTube, Twitch, or any other real service.",
            "Experimental crates are standalone and unverified in the shipped app. Their descriptions say what the code sets out to do, not what has been verified in the shipped app.",
            "camera-link notes say no phone or tablet has been tried; tests used a browser and a fake camera.",
            "docs/Reality-engine-design.md, design of 23 December 2026, says screens, light control, AI, and the connection to the app are not built; no real phone, camera, light, microphone, or room has been tried.",
            "docs/Production-scale.md is a goals and acceptance-test plan. It reports no results and says there is no universal stream-count guarantee.",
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
            "Repository: https://github.com/byronwade/producer.byronwade.com",
            "Research agenda: https://github.com/byronwade/producer.byronwade.com/blob/main/RESEARCH.md",
            "Citation metadata: https://github.com/byronwade/producer.byronwade.com/blob/main/CITATION.cff",
            "Website: https://producer.byronwade.com",
            "Release: https://github.com/byronwade/producer.byronwade.com/releases/latest",
            "Leaks & Logic: https://leaksandlogic.com/",
          ],
        },
      ],
    },
  ],
};
