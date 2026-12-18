import type { InlineLink } from "./home";

export interface FaqEntry {
  id: string;
  category: "Cost & Timing" | "Safety & Health" | "Inspection & Testing" | "Process & Prevention";
  question: string;
  answer: string;
}

export const FAQ_METADATA = {
  title: "Mold Removal FAQ Montgomery AL | 10 Key Questions",
  description:
    "Clear answers to the top 10 questions about mold removal, black mold safety, testing, cost, and prevention in Montgomery, AL. Tap Call Now for help.",
};

export const FAQ_CONTENT = {
  h1: "Frequently Asked Questions About Mold Removal in Montgomery, AL",
  heroSubtitle:
    "Straightforward, plain-language answers to the 10 questions Montgomery and River Region property owners ask most before picking up the phone.",
  heroImage: "/images/moisture-meter-inspection.jpg",
  heroImageAlt: "Mold specialist checking wall moisture stain with digital meter in Montgomery AL",
  introParagraphs: [
    "Mold problems create urgent questions—and sorting reliable building science from scare tactics can feel overwhelming when you are staring at a damp ceiling stain or smelling mustiness in a closet. Below, we answer ten core questions covering cleanup thresholds, black mold myths, laboratory testing, pricing drivers, health precautions, and year-round moisture control across Montgomery, {{link:0}}, {{link:1}}, {{link:2}}, {{link:3}}, and {{link:4}}.",
    "Need specific advice on your own home or commercial building? Browse our detailed {{link:5}} or {{link:6}} guides, or skip the guesswork and tap Call Now to speak directly with a local River Region specialist. For additional federal public-health reference material, consult the {{link:7}}.",
  ],
  introLinks: [
    { anchor: "Prattville, AL", href: "/locations/prattville-al" },
    { anchor: "Millbrook, AL", href: "/locations/millbrook-al" },
    { anchor: "Wetumpka, AL", href: "/locations/wetumpka-al" },
    { anchor: "Pike Road, AL", href: "/locations/pike-road-al" },
    { anchor: "Deatsville, AL", href: "/locations/deatsville-al" },
    { anchor: "mold remediation in Montgomery", href: "/services/mold-remediation" },
    { anchor: "mold inspection in Montgomery", href: "/services/mold-inspection" },
    {
      anchor: "EPA Mold Resources",
      href: "https://www.epa.gov/mold",
      external: true,
    },
  ] as InlineLink[],
  faqs: [
    {
      id: "cost-montgomery",
      category: "Cost & Timing",
      question: "1. How much does mold removal cost in Montgomery, AL?",
      answer:
        "There is no honest flat rate for mold removal because every building and moisture event is unique. Final pricing depends on six measurable factors: the total square footage affected, which materials are involved (cleaning hard framing costs less than removing soaked drywall, cabinetry, and carpet), accessibility (open main-level rooms versus tight crawl spaces or steep attics), the containment and HEPA filtration setup required, drying equipment duration, and whether finish rebuild is included. An on-site moisture assessment with a written scope of work is the only way to get an accurate quote.",
    },
    {
      id: "diy-vs-pro",
      category: "Safety & Health",
      question: "2. Can I clean mold myself, or when is professional help required?",
      answer:
        "Federal EPA guidelines note that isolated surface patches smaller than roughly 10 square feet (about 3 by 3 feet) on non-porous surfaces like bathroom tile can often be cleaned safely by healthy homeowners once the moisture cause is fixed. You should call a professional whenever growth exceeds 10 square feet, penetrates porous drywall or framing, hides inside walls or HVAC ducts, follows storm flooding or sewage backup, appears heavy and dark on soaked cellulose, or affects a household with asthma, infants, older adults, or immune sensitivities.",
    },
    {
      id: "removal-vs-remediation",
      category: "Process & Prevention",
      question: "3. What is the difference between mold removal and mold remediation?",
      answer:
        "Mold removal refers specifically to the physical step of cleaning or cutting away visible fungal colonies. Mold remediation encompasses the complete building-science protocol: finding and stopping the moisture source, isolating the contaminated zone with negative-air containment and HEPA air scrubbers, safely removing damaged porous materials, HEPA-cleaning salvageable framing, drying structural lumber to safe targets, and verifying completion so growth cannot return.",
    },
    {
      id: "black-mold-bleach",
      category: "Safety & Health",
      question: "4. Is all black mold dangerous, and can I kill it with household bleach?",
      answer:
        "Color alone never identifies a mold species—many common household molds look dark green, brown, or black, and only lab microscopy confirms Stachybotrys. Regardless of species, heavy indoor mold can trigger respiratory and allergy symptoms and should be removed safely under containment. The EPA does not recommend routine bleach use for mold: bleach does not penetrate porous drywall or wood roots, leaves moisture behind, and creates toxic gas if ever mixed with ammonia-based cleaners.",
    },
    {
      id: "testing-vs-inspection",
      category: "Inspection & Testing",
      question: "5. Do I need laboratory mold testing, or is a visual moisture inspection enough?",
      answer:
        "If mold is clearly visible on damp sheetrock or crawl space joists, you usually do not need a lab test just to decide whether to remove it—a visual and moisture-meter inspection maps the spread and locates the water leak so cleanup can begin right away. Accredited air and surface testing is genuinely valuable when you smell mustiness with no visible source, when a real estate transaction or tenant dispute requires data, or when you want independent clearance proof after remediation finishes.",
    },
    {
      id: "diy-test-kits",
      category: "Inspection & Testing",
      question: "6. Are store-bought DIY petri-dish mold test kits reliable in Alabama?",
      answer:
        "No. Mold spores occur naturally in outdoor air everywhere across Central Alabama and drift through every open doorway. Leaving an open nutrient plate on a counter will almost always sprout fuzzy spots even inside a dry, healthy home. Professional air testing uses calibrated spore-trap pumps and compares indoor samples directly against a same-day Montgomery outdoor control baseline to determine whether an indoor amplification source actually exists.",
    },
    {
      id: "timeline-stay-home",
      category: "Cost & Timing",
      question: "7. How long does mold remediation take, and do we have to leave our home?",
      answer:
        "Localized single-room projects often finish within one to three days including structural drying, while extensive multi-room, attic, or crawl-space projects can take four to seven days before reconstruction starts. Many families remain comfortably in unaffected rooms when strict negative-air containment seals off the work area—though temporary relocation may be advisable if central HVAC must stay off during peak Alabama heat or if an occupant has severe respiratory sensitivity.",
    },
    {
      id: "mold-return-prevention",
      category: "Process & Prevention",
      question: "8. Will mold come back after professional remediation is completed?",
      answer:
        "Mold cannot grow without moisture. If a crew wipes surfaces but ignores a slow plumbing drip, unvented bathroom exhaust fan, clogged AC condensate line, or damp bare-dirt crawl space, spores will inevitably regrow. Permanent success pairs thorough physical cleanup with fixing the water entry point, keeping indoor relative humidity between 30 and 50 percent, and drying any future water spills within 24 to 48 hours.",
    },
    {
      id: "insurance-coverage",
      category: "Cost & Timing",
      question: "9. Does homeowners or commercial property insurance cover mold removal in Alabama?",
      answer:
        "Insurance coverage depends entirely on your specific policy endorsements and the underlying cause of water damage. Sudden, accidental events such as a burst supply pipe are frequently handled differently than long-term maintenance leaks, roof wear, or groundwater seepage, and many policies cap mold coverage amounts. Always review your policy declarations, photograph damage thoroughly, and speak with your insurer before non-emergency demolition begins.",
    },
    {
      id: "what-to-prepare-call",
      category: "Process & Prevention",
      question: "10. What should I have ready before tapping Call Now to speak with a specialist?",
      answer:
        "Because this is a fast phone-only service with zero slow web forms, having five quick details ready helps match you immediately: your city and neighborhood (Montgomery, Prattville, Millbrook, Wetumpka, Pike Road, or Deatsville), the exact room or zone showing mold or musty odors, the approximate size of the affected patch, any recent leaks or storm water history, and whether the property is residential or commercial. Please avoid disturbing visible mold or pointing household fans at it before your assessment.",
    },
  ] as FaqEntry[],
};
