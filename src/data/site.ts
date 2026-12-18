export const SITE_CONFIG = {
  brandLogo: "Mold Removal Montgomery",
  siteName: "Mold Removal Montgomery",
  domain: "https://moldremovalmontgomery.com",
  phoneHref: "tel:+17262689261",
  callCtaLabel: "Call Now",
  mapShareUrl: "https://maps.app.goo.gl/CUBsv7f4EYtoAMJq5",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Montgomery,+AL,+USA&ll=32.3798244,-86.3075741&z=11&output=embed",
  primaryCity: "Montgomery, AL",
  regionName: "Central Alabama & the River Region",
  serviceHours: "Mon – Sun: 7:00 AM – 9:00 PM (Urgent Water & Mold Dispatch Available)",
};

export const EXTERNAL_AUTHORITIES = {
  epaMold: {
    label: "U.S. EPA Mold Resources and Cleanup Guidelines",
    url: "https://www.epa.gov/mold",
  },
  epaBriefGuide: {
    label: "EPA Brief Guide to Mold, Moisture, and Your Home",
    url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
  },
  epaCleanup: {
    label: "EPA Mold Cleanup in Your Home",
    url: "https://www.epa.gov/mold/mold-cleanup-your-home",
  },
  epaCommercial: {
    label: "EPA Guide to Mold Remediation in Schools and Commercial Buildings",
    url: "https://www.epa.gov/mold/mold-remediation-schools-and-commercial-buildings-guide-chapter-1",
  },
  cdcMold: {
    label: "CDC Mold and Health Guidance",
    url: "https://www.cdc.gov/mold-health/",
  },
  iicrc: {
    label: "IICRC Cleaning and Restoration Industry Standards",
    url: "https://iicrc.org",
  },
  adph: {
    label: "Alabama Department of Public Health Environmental Guidance",
    url: "https://www.alabamapublichealth.gov",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

export const CALLER_CHECKLIST = [
  {
    title: "Property City & Neighborhood",
    detail:
      "Share whether the building is in Montgomery, Prattville, Millbrook, Wetumpka, Pike Road, or Deatsville so we connect you directly with a nearby specialist.",
  },
  {
    title: "Exact Area Showing Growth or Odor",
    detail:
      "Note whether the issue is in a crawl space, attic, bathroom ceiling, drywall cavity, HVAC closet, basement, or commercial suite.",
  },
  {
    title: "Approximate Size of the Affected Zone",
    detail:
      "A rough estimate (for example, a small patch near a vent versus a full wall or floor joist bay) helps determine whether inspection, testing, or full containment is needed.",
  },
  {
    title: "Recent Leaks, Storms, or Humidity Spikes",
    detail:
      "Mention any roof flashing leak, burst supply line, air-conditioner drip pan overflow, or lingering dampness after heavy River Region rainfall.",
  },
  {
    title: "Property Type & Occupant Sensitivities",
    detail:
      "Let the specialist know if the site is an occupied single-family home, rental property, or active business, and whether anyone indoors has asthma or respiratory concerns.",
  },
];
