import type { Paper } from "@/lib/papers/types";

export const subfieldPaper: Paper = {
  slug: "subfield-septic-retrofit-treatment",
  id: "WI-2026-S01",
  title:
    "Retrofitting enhanced treatment into existing septic tanks: design goals, development status, and the evidence still required for Subfield",
  shortTitle: "Subfield septic retrofit treatment",
  status: "Design & Status Note",
  domain: "Subfield",
  recordDate: "2026-12-26",
  recordDateLabel: "26 December 2026",
  authors: ["Byron Wade", "Wade's Inc."],
  affiliationNote:
    "Public design and status note. No treatment results, ratings, approvals, or installations are reported. This paper is published on wadesinc.io. The engineering and hardware repository remains private.",
  summary:
    "Development preview of an in-tank retrofit concept. Untested. No county approval. No released treatment rating.",
  links: [{ label: "Public site", href: "https://subfield.thorbis.com/" }],
  citationPlain:
    "Wade, B. (2026). Retrofitting enhanced treatment into existing septic tanks: design goals, development status, and the evidence still required for Subfield. Wade's Inc. Record WI-2026-S01. Design and status note, public site fetched 26 December 2026. Development preview, untested. Published at https://wadesinc.io/papers/subfield-septic-retrofit-treatment.",
  citationBibtex: `@techreport{wade2026subfield,
  author = {Wade, Byron},
  title = {Retrofitting enhanced treatment into existing septic tanks: design goals, development status, and the evidence still required for Subfield},
  institution = {Wade's Inc.},
  year = {2026},
  number = {WI-2026-S01},
  url = {https://wadesinc.io/papers/subfield-septic-retrofit-treatment},
  note = {Design and status note. Development preview. Untested. No county approval. Engineering and hardware repository remains private.}
}`,
  sections: [
    {
      id: "abstract",
      title: "Abstract",
      blocks: [
        {
          type: "p",
          text: "Subfield is an engineering-development program for a retrofit enhanced-treatment system designed to go inside a suitable existing concrete septic tank, be serviced from above, and keep a record with the house. The public description organizes the concept as settling in the first compartment, treatment with air and lift-out media in the second, gravity UV polishing before the pump, and dosing and reporting through a wall station.",
        },
        {
          type: "p",
          text: "This note describes those design goals and the software and engineering boundaries stated publicly, and it sets out what remains unreleased: host-tank compatibility, treatment capacity, approvals, service intervals, structural and electrical specifications, final pump selection, and independently verified treatment performance. There are no treatment results, ratings, approvals, or installations to report.",
        },
      ],
    },
    {
      id: "problem",
      title: "Problem statement",
      blocks: [
        {
          type: "p",
          text: "The public site headline is: Before you replace your septic system, upgrade the tank you already have. It lists common starting points: soggy spots or slow drains, a replacement quote, a dug-up yard, an inspection at sale. It says anyone can buy the system but strongly prefers installation by a licensed septic or onsite wastewater professional, and that local codes and permit requirements apply. Its comparison of retrofit and replacement says neither path guarantees the drainfield can stay.",
        },
        {
          type: "note",
          text: "Development preview, fetched 2026-12-26. The site labels its images Concept rendering, illustrative, not a released design, and untested.",
        },
      ],
    },
    {
      id: "architecture",
      title: "System architecture and methodology",
      blocks: [
        {
          type: "diagram",
          id: "subfield-cutaway",
          figure: "FIG. 01",
          caption:
            "Architectural cross-section of a two-compartment underground tank with all four concept stages. Untested development preview. Not a released treatment train.",
        },
        {
          type: "diagram",
          id: "subfield-stepper",
          figure: "FIG. 02",
          caption:
            "Interactive walk through the four public stages. Design description only. Untested.",
        },
        {
          type: "diagram",
          id: "subfield-flow",
          figure: "FIG. 03",
          caption:
            "Public four-stage concept: settle, treat, polish, then dose and report. The diagram is a design description, not a measured process.",
        },
        {
          type: "ol",
          items: [
            "Settle. Compartment 1 stays quiet.",
            "Treat. Air and lift-out media work in compartment 2.",
            "Polish. Gravity UV sits before the pump.",
            "Dose and report. The wall station shows what is due.",
          ],
        },
        {
          type: "p",
          text: "Treatment, UV, and pumping stay inside the tank, reached through the two standard 24-inch access ports. The illustrated tank is a standard two-compartment concrete tank; the combined media and aeration unit is shown as sectional modules, a design still in progress. The system is designed to go inside a suitable existing two-compartment tank without a separate basin; the fit review confirms whether a tank qualifies.",
        },
        {
          type: "p",
          text: "It does not fit every septic tank. Condition, geometry, access, usable treatment and solids-storage volume, ventilation, and the downstream field must all be reviewed. Design goals, explicitly not promises: plain-language status, reasons for service, a clear cost before work, individually retrievable modules, identified components, and a property service record. The property service record is a feature in development, not available today.",
        },
        {
          type: "p",
          text: "The system is not maintenance-free. Pumping, required inspections, wear parts, and purchased-pump care still matter. The plan is to manufacture Subfield's treatment, mounting, control, and connection assemblies; pumps are purchased from qualified manufacturers. Production arrangements for the air pump or blower are still being evaluated. Role experiences for homeowners, installers and maintainers, and authorized officials are under development; the demonstration uses synthetic data.",
        },
      ],
    },
    {
      id: "measurements",
      title: "Verified measurements",
      blocks: [
        {
          type: "note",
          text: "None in the sense of measured treatment performance. The verified facts are status statements.",
        },
        {
          type: "ul",
          items: [
            "Subfield is an engineering-development program. There is no released structural rating, electrical specification, final pump selection, independently verified treatment performance or maintenance interval yet.",
            "Approximately 600 US gallons per day is an initial development duty. A rating requires testing of the complete configuration at defined wastewater loads and operating conditions. It is not rated for 600 gallons a day.",
            "A three-to-five-year maintenance interval is not established.",
            "Development preview. Host-tank compatibility, treatment capacity, approvals and service intervals are not yet released.",
            "Planned launch focus is Santa Cruz County, California. That is a plan, not a county approval: the system has no county approval, and none is installed there.",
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
            "Fit envelope for host tanks and adapters.",
            "Treatment capacity and verified effluent performance under defined loads and operating conditions, including winter performance.",
            "Oxygen transfer, solids accumulation, and service burden.",
            "Structural and electrical specifications, final pump and blower selection.",
            "Service intervals.",
            "Permitting and county approval.",
            "UV disinfection envelope. The public site names gravity UV as part of the concept; no verified disinfection result is published.",
          ],
        },
        {
          type: "p",
          text: "A proposed evaluation approach appears only as a proposal, not a completed test, and is not a Subfield result. This verified open research paper is published on wadesinc.io. The engineering and hardware repository remains private and is not linked from this site.",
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
            "Public site: https://subfield.thorbis.com/",
            "This paper: https://wadesinc.io/papers/subfield-septic-retrofit-treatment",
            "The engineering and hardware repository remains private and is not linked from this site.",
          ],
        },
      ],
    },
  ],
};
