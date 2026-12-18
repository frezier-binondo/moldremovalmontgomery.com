import { CORE_SERVICES, type ServiceItem } from "./services-core";
import { SPECIALIZED_SERVICES } from "./services-specialized";

export type { ServiceItem };

export const ALL_SERVICES: ServiceItem[] = [...CORE_SERVICES, ...SPECIALIZED_SERVICES];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ALL_SERVICES.find((service) => service.slug === slug);
}

export const SERVICES_HUB_METADATA = {
  title: "Mold Removal Services Montgomery AL",
  description:
    "Explore 9 specialized mold removal, remediation, inspection, testing, attic, and crawl space services in Montgomery, AL. Tap Call Now for local help.",
};

export const SERVICES_HUB_CONTENT = {
  h1: "Mold Removal & Remediation Services in Montgomery, AL",
  heroSubtitle:
    "Every mold issue in Central Alabama starts with moisture—and solving it permanently requires matching the exact diagnostic or remediation protocol to your building. Browse our 9 specialized Montgomery service pillars below, or tap Call Now for immediate phone guidance.",
  heroImage: "/images/hepa-containment-scrubber.jpg",
  heroImageAlt: "Technician setting up HEPA air scrubber inside plastic containment in Montgomery AL",
  introHeading: "A Stronger, Source-First Approach to Every Mold Problem in Montgomery",
  introParagraphs: [
    "Mold growth inside a Montgomery home or commercial property is never a one-size-fits-all cleanup task. A patch of condensation mold on plywood roof decking above a Dalraida ranch requires completely different tools and building-science fixes than dark growth soaked into drywall after a supply-line leak in Old Cloverdale, or high-humidity joist colonization beneath a raised pier foundation in Wetumpka. That is why we structure our local specialist network around nine focused service silos—covering diagnostics, full containment remediation, property-specific workflows, and high-risk structural zones.",
    "Across Montgomery County and the surrounding River Region, long stretches of humid subtropical weather keep outdoor dew points elevated well into autumn. Whenever roof flashing fails during a thunderstorm, an HVAC condensate pan backs up inside a hallway closet, or ground moisture evaporates unchecked beneath a home, organic materials like gypsum paper, wood framing, and batt insulation absorb water rapidly. Within 24 to 48 hours, dormant airborne spores colonize damp surfaces and begin releasing volatile microbial odors and fresh spores into indoor air.",
    "If you are unsure whether your situation calls for straightforward {{link:0}}, full-containment {{link:1}}, or unbiased laboratory {{link:2}}, you do not have to guess alone. Our phone-only model eliminates slow web forms and automated email delays: one direct call connects you with a local Montgomery specialist who listens to what you see and smell, tells you honestly whether DIY care is safe or professional containment is needed, and explains what to expect during an on-site moisture assessment.",
  ],
  introLinks: [
    { anchor: "mold inspection in Montgomery", href: "/services/mold-inspection" },
    { anchor: "mold remediation in Montgomery", href: "/services/mold-remediation" },
    { anchor: "mold testing in Montgomery", href: "/services/mold-testing" },
  ],
  choosingHeading: "How to Choose the Right Mold Service Before You Call",
  choosingParagraphs: [
    "Understanding how the nine services fit together saves homeowners and property managers both time and money. Start with clarity: if you smell mustiness or suspect water damage behind finished walls, an instrument-assisted inspection is the logical first step before cutting into drywall. If a real estate transaction, tenant concern, or post-cleanup verification demands lab numbers, accredited spore-trap testing provides objective indoor-versus-outdoor proof.",
    "Once active colonization exceeds roughly 10 square feet—or involves dark growth on soaked cellulose, hidden HVAC plenums, or multi-room spread—professional containment becomes essential. Specialized {{link:0}} applies strict PPE and negative-air isolation to heavy dark patches, while structural zone teams tackle Montgomery's two biggest hidden moisture traps through dedicated {{link:1}} and {{link:2}}. Finally, when water and mold have damaged sheetrock, trim, or flooring, coordinated {{link:3}} carries the project safely from dry-out verification all the way back to finished walls.",
    "Every single one of these nine services extends beyond the Montgomery city limits into neighboring River Region communities, including {{link:4}}, {{link:5}}, {{link:6}}, {{link:7}}, and {{link:8}}. Regardless of which city or ZIP code you call from, the standard remains identical: trace the water source first, contain spores tightly, clean and dry the structure thoroughly, and verify the result in plain language.",
  ],
  choosingLinks: [
    { anchor: "black mold removal in Montgomery", href: "/services/black-mold-removal" },
    { anchor: "attic mold removal in Montgomery", href: "/services/attic-mold-removal" },
    { anchor: "crawl space mold removal in Montgomery", href: "/services/crawl-space-mold-removal" },
    { anchor: "mold damage restoration in Montgomery", href: "/services/mold-damage-restoration" },
    { anchor: "Prattville, AL", href: "/locations/prattville-al" },
    { anchor: "Millbrook, AL", href: "/locations/millbrook-al" },
    { anchor: "Wetumpka, AL", href: "/locations/wetumpka-al" },
    { anchor: "Pike Road, AL", href: "/locations/pike-road-al" },
    { anchor: "Deatsville, AL", href: "/locations/deatsville-al" },
  ],
  standardsHeading: "What Every Written Estimate Should Include",
  standardsParagraphs: [
    "Because responsible remediation depends on real building measurements rather than guesswork, local specialists inspect moisture levels on site before giving a firm written quote. When reviewing any scope of work for residential or commercial property in Montgomery, look for five essentials: identification of the underlying water or humidity source; clear containment and HEPA air-filtration methods; an itemized list of porous materials to be removed versus framing to be cleaned; target wood-moisture or clearance criteria; and realistic drying timelines. For federal reference standards on safe home cleanup, review the {{link:0}} and {{link:1}}.",
  ],
  standardsLinks: [
    {
      anchor: "EPA Brief Guide to Mold, Moisture, and Your Home",
      href: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      external: true,
    },
    {
      anchor: "CDC Mold and Health resources",
      href: "https://www.cdc.gov/mold-health/",
      external: true,
    },
  ],
};
