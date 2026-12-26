export const site = {
  name: "Wade's Inc.",
  domain: "wadesinc.io",
  url: "https://wadesinc.io",
  email: "bw@wadesinc.io",
  description:
    "Wade's Inc. is a California corporation, doing business as Wade's Plumbing & Septic. This site records the operating work and the applied research, with public source, live sites, licenses, and current status.",
  year: 2026,
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/papers", label: "Papers" },
  { href: "/research", label: "Research" },
  { href: "/structure", label: "Structure" },
  { href: "/operating", label: "Operating" },
  { href: "/letter", label: "Letter" },
] as const;
