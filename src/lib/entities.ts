export type LinkItem = {
  label: string;
  href: string;
};

export type ProofItem = {
  label: string;
  value: string;
  href?: string;
};

export type Entity = {
  slug: string;
  name: string;
  group: "operating" | "research" | "engineering";
  kicker: string;
  summary: string;
  status: string;
  thesis: string[];
  limits: string[];
  proof: ProofItem[];
  links: LinkItem[];
};

export const operating: Entity[] = [
  {
    slug: "wades-plumbing-and-septic",
    name: "Wade's Plumbing & Septic",
    group: "operating",
    kicker: "Trade DBA",
    summary:
      "The trade name of Wade's Inc. Plumbing and septic installation work, with the public company site and its source published in the open.",
    status: "Operating",
    thesis: [
      "Wade's Plumbing & Septic is the doing-business-as name of Wade's Inc. It is the trade work of the corporation.",
      "The public site describes plumbing and septic installation. The site source is a public repository under GPL-2.0.",
    ],
    limits: [
      "The trade site is the place for service details. This page records the public company site, the public source, and the license.",
    ],
    proof: [
      {
        label: "Live site",
        value: "wadesplumbingandseptic.com",
        href: "https://www.wadesplumbingandseptic.com/",
      },
      {
        label: "Public repository",
        value: "github.com/byronwade/wadesplumbingandseptic.com",
        href: "https://github.com/byronwade/wadesplumbingandseptic.com",
      },
      { label: "License", value: "GPL-2.0" },
      { label: "Role", value: "Trade DBA of Wade's Inc." },
    ],
    links: [
      {
        label: "Live site",
        href: "https://www.wadesplumbingandseptic.com/",
      },
      {
        label: "Source",
        href: "https://github.com/byronwade/wadesplumbingandseptic.com",
      },
    ],
  },
  {
    slug: "thorbis",
    name: "Thorbis",
    group: "operating",
    kicker: "Field-service software",
    summary:
      "Operating software for plumbing, HVAC, and electrical shops. Founded by Byron Wade from inside the trade.",
    status: "Public site",
    thesis: [
      "Thorbis is field-service operating software. The public site describes one job, from the first call through payment, for plumbing, HVAC, and electrical shops.",
      "Byron Wade founded Thorbis. The public founder line on thorbis.com says the software came from shops that were running the day on a whiteboard and a group text.",
      "The core Thorbis repositories are private. The public code link on this site is the iOS repository.",
    ],
    limits: [
      "Thorbis is shown here as operating software founded by Byron Wade, placed beside the trade work.",
    ],
    proof: [
      { label: "Live site", value: "thorbis.com", href: "https://thorbis.com/" },
      {
        label: "Public repository",
        value: "github.com/byronwade/thorbis-ios",
        href: "https://github.com/byronwade/thorbis-ios",
      },
      { label: "Public code", value: "Native iOS app, Swift" },
      { label: "Founder", value: "Byron Wade" },
    ],
    links: [
      { label: "Live site", href: "https://thorbis.com/" },
      {
        label: "Public iOS source",
        href: "https://github.com/byronwade/thorbis-ios",
      },
    ],
  },
];

export const research: Entity[] = [
  {
    slug: "dits",
    name: "Dits",
    group: "research",
    kicker: "Version control for large assets",
    summary:
      "Local-first version control for large media and binary files. FastCDC chunking and BLAKE3 content IDs, used alongside Git.",
    status: "Alpha v0.1.5",
    thesis: [
      "Asset-heavy work is often split across Git for code and a separate store for video, images, and other large binaries. Dits is built for that mixed workspace.",
      "The current alpha is a local, offline engine. FastCDC finds chunk boundaries from the content. BLAKE3 supplies content IDs. Text-like files can use embedded Git objects, while large binary content uses Dits manifests and chunks.",
      "The public site describes Git-shaped local commands, byte-exact reconstruction, and integrity checks. The longer path of semantic media records and team sync is still research and roadmap.",
    ],
    limits: [
      "Alpha software. The public status notes say to evaluate it on disposable or independently backed-up projects.",
      "Network push, fetch, and network clone do not transfer repository data. Peer-to-peer transport, a hosted service, and public SDKs are not shipped.",
      "Destructive garbage collection is disabled. Public repository encoding is not yet a stable third-party contract.",
    ],
    proof: [
      {
        label: "Live site",
        value: "dits.byronwade.com",
        href: "https://dits.byronwade.com/",
      },
      {
        label: "Public repository",
        value: "github.com/byronwade/dits.byronwade.com",
        href: "https://github.com/byronwade/dits.byronwade.com",
      },
      { label: "License", value: "Apache-2.0 OR MIT" },
      { label: "Status", value: "Alpha v0.1.5" },
      { label: "Language", value: "Rust" },
    ],
    links: [
      { label: "Live site", href: "https://dits.byronwade.com/" },
      { label: "Source", href: "https://github.com/byronwade/dits.byronwade.com" },
    ],
  },
  {
    slug: "producer",
    name: "Producer",
    group: "research",
    kicker: "Live production and filmmaking",
    summary:
      "Open-source, local-first, AI-native live production, capture, and editing studio for Windows. GPL-2.0.",
    status: "Public GPL-2.0",
    thesis: [
      "Producer is an open-source, local-first, AI-native live production, capture, and editing studio for Windows. The public site describes capture, live switching, color, and sound in one application.",
      "The published Windows bundle is Producer 1.0.1. The public site labels later features as in testing, being built, or planned.",
      "The source is public under GPL-2.0. Byron built the studio for his own production work, including the YouTube channel Leaks & Logic.",
    ],
    limits: [
      "Windows only in the current public release.",
      "The public site says today's 1.0.1 has no editing timeline, captions, or 3D yet. This site does not claim a timeline in 1.0.1.",
      "No benchmark results, user studies, or outside evaluations have been published for Producer.",
      "AI features require the native Codex runtime and a ChatGPT account. Exports need Python and FFmpeg.",
      "Streaming was tried with stand-in services on the machine where Producer was made. It has not been presented as tested on YouTube or Twitch.",
    ],
    proof: [
      {
        label: "Live site",
        value: "producer.byronwade.com",
        href: "https://producer.byronwade.com",
      },
      {
        label: "Public repository",
        value: "github.com/byronwade/producer.byronwade.com",
        href: "https://github.com/byronwade/producer.byronwade.com",
      },
      { label: "License", value: "GPL-2.0" },
      { label: "Status", value: "Public GPL-2.0 · Windows 1.0.1" },
      { label: "Language", value: "Rust" },
    ],
    links: [
      {
        label: "Live site",
        href: "https://producer.byronwade.com",
      },
      {
        label: "Source",
        href: "https://github.com/byronwade/producer.byronwade.com",
      },
      {
        label: "Leaks & Logic",
        href: "https://leaksandlogic.com/",
      },
    ],
  },
  {
    slug: "subfield",
    name: "Subfield",
    group: "research",
    kicker: "Onsite wastewater retrofit",
    summary:
      "Engineering development preview for an in-tank retrofit enhanced treatment system. The public site labels the work untested.",
    status: "Development preview",
    thesis: [
      "Subfield is engineering work on an enhanced onsite wastewater system designed to go inside a suitable existing concrete tank, with service from above and a record that stays with the house.",
      "The public headline is practical: before replacing a septic system, look at upgrading the tank already in the ground. That question comes directly from plumbing and septic field work.",
      "The public site is a development preview. Concept renderings are labeled untested. Host-tank compatibility, treatment capacity, approvals, and service intervals are not yet released.",
      "The verified open research paper WI-2026-S01 is published on this site. The engineering and hardware repository remains private.",
    ],
    limits: [
      "Development preview. Untested.",
      "No county approval, released treatment rating, or shipping product is claimed here.",
      "Approximately 600 US gallons per day is an initial development duty, not a released rating.",
      "The engineering and hardware repository remains private and is not linked from this site.",
    ],
    proof: [
      {
        label: "Live site",
        value: "subfield.thorbis.com",
        href: "https://subfield.thorbis.com/",
      },
      {
        label: "Research paper",
        value: "WI-2026-S01",
        href: "/papers/subfield-septic-retrofit-treatment",
      },
      {
        label: "Public repository",
        value: "None. The engineering and hardware repository remains private.",
      },
      { label: "Status", value: "Development preview · untested" },
    ],
    links: [
      { label: "Live site", href: "https://subfield.thorbis.com/" },
      {
        label: "Research paper",
        href: "/papers/subfield-septic-retrofit-treatment",
      },
    ],
  },
];

export const engineering: Entity[] = [
  {
    slug: "wormhole",
    name: "Wormhole",
    group: "engineering",
    kicker: "Peer-to-peer folder mounting",
    summary:
      "Public Rust project for mounting a remote folder over a peer-to-peer QUIC/TLS connection.",
    status: "Public",
    thesis: [
      "Wormhole is a public engineering project for mounting a remote directory as a local folder. The README describes a join code, a QUIC/TLS tunnel, and clients on macOS, Linux, and Windows.",
      "It sits in the secondary engineering list because the repository is public and the work is real systems code. It is not presented as a Wade's Inc. research division.",
    ],
    limits: [
      "Cargo.toml declares MIT OR Apache-2.0. A license file was not present in the repository root when this site was prepared.",
    ],
    proof: [
      {
        label: "Public repository",
        value: "github.com/byronwade/Wormhole",
        href: "https://github.com/byronwade/Wormhole",
      },
      { label: "License declaration", value: "MIT OR Apache-2.0 in Cargo.toml" },
      { label: "Language", value: "Rust" },
      { label: "Status", value: "Public" },
    ],
    links: [
      { label: "Source", href: "https://github.com/byronwade/Wormhole" },
    ],
  },
  {
    slug: "memoria",
    name: "memoria",
    group: "engineering",
    kicker: "Git forensics for coding tools",
    summary:
      "Public TypeScript project: an AI coding companion that uses git history to surface hidden file dependencies.",
    status: "Public MIT",
    thesis: [
      "memoria is a public MCP server. It reads git history to show files that tend to change together, so a coding assistant can see dependencies that a single open file does not reveal.",
      "The repository is MIT licensed. The public site is memoria.byronwade.com. Last public repository activity listed at the time of the research brief was August 2026.",
    ],
    limits: [
      "Repository activity listed in the December 2026 research brief was last pushed in August 2026.",
    ],
    proof: [
      {
        label: "Live site",
        value: "memoria.byronwade.com",
        href: "https://memoria.byronwade.com/",
      },
      {
        label: "Public repository",
        value: "github.com/byronwade/memoria",
        href: "https://github.com/byronwade/memoria",
      },
      { label: "License", value: "MIT" },
      { label: "Language", value: "TypeScript" },
      { label: "Status", value: "Public" },
    ],
    links: [
      { label: "Live site", href: "https://memoria.byronwade.com/" },
      { label: "Source", href: "https://github.com/byronwade/memoria" },
    ],
  },
];

export const allEntities: Entity[] = [...operating, ...research, ...engineering];

export function getEntity(slug: string): Entity | undefined {
  return allEntities.find((entity) => entity.slug === slug);
}

export function entityPath(entity: Entity): string {
  switch (entity.group) {
    case "operating":
      return `/operating/${entity.slug}`;
    case "research":
    case "engineering":
      return `/research/${entity.slug}`;
    default: {
      const exhaustive: never = entity.group;
      return exhaustive;
    }
  }
}
