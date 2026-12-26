export const site = {
  name: "Wade's Inc.",
  domain: "wadesinc.io",
  url: "https://wadesinc.io",
  email: "bw@wadesinc.io",
  description:
    "Wade's Inc. is a California holding and operating company. It builds field-tested plumbing operations, contractor software, and open technical research from the trade up.",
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
