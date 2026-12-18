import type { InlineLink } from "./home";

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  internalLinks: InlineLink[];
  externalLink: { anchor: string; url: string; context: string };
}

export const BLOG_HUB_METADATA = {
  title: "Montgomery Mold Removal Blog | Moisture & Air Guides",
  description:
    "Plain-language guides on Montgomery, AL mold prevention, humidity control, black mold safety, and crawl space moisture. Tap Call Now for local help.",
};

export const BLOG_HUB_CONTENT = {
  h1: "Montgomery Mold & Indoor Air Quality Resource Blog",
  heroSubtitle:
    "Clear, honest building-science guides written specifically for Central Alabama homeowners, landlords, and commercial facility managers—covering how moisture behaves in Montgomery, when DIY care is safe, and when to tap Call Now for a specialist.",
  heroImage: "/images/before-after-mold-restoration.jpg",
  heroImageAlt: "Before and after interior wall mold restoration in Montgomery AL",
  editorialHeading: "Practical Mold Education Tailored to Central Alabama's Climate",
  editorialParagraphs: [
    "Most online articles about household mold are written for dry western states or cold northern basements, leaving Montgomery property owners with advice that simply does not fit Central Alabama. Telling a homeowner in Old Cloverdale or Wetumpka to 'open the crawl space vents in July to dry out the joists' actually backfires—because 92-degree Alabama air carrying a 74-degree dew point dumps massive amounts of condensation onto cool subfloor lumber the instant it blows beneath the house.",
    "Our local resource blog bridges that gap with straightforward, hype-free explanations built around Montgomery's real weather, red clay soil, and neighborhood housing stock. Every guide breaks down three essential questions: what is physically causing the moisture problem, whether a small surface patch can be cleaned safely on your own or demands professional containment, and what details to gather before calling a local specialist.",
    "Whether you are investigating a stubborn musty smell near an air handler and considering a {{link:0}}, trying to tell harmless grout mildew apart from growth that warrants {{link:1}}, protecting wooden floor joists via {{link:2}}, or managing seasonal humidity in nearby {{link:3}} and {{link:4}}, start with the in-depth field guides below.",
    "Every article in our library is written to help you take calm, informed action rather than reacting to fear-based sales pitches. You will find clear explanations of federal cleanup thresholds, honest breakdowns of when laboratory air testing helps versus when it simply delays drying, and room-by-room maintenance habits engineered specifically for Central Alabama's red clay soils, long humid summers, and sudden spring rainstorms. When a problem moves beyond simple housekeeping—such as hidden moisture behind painted drywall, wet attic decking, or widespread joist colonization—remember that you can tap Call Now from any page to speak directly with a local River Region specialist without filling out slow online forms.",
  ],
  editorialLinks: [
    { anchor: "mold inspection in Montgomery", href: "/services/mold-inspection" },
    { anchor: "black mold removal in Montgomery", href: "/services/black-mold-removal" },
    { anchor: "crawl space mold removal in Montgomery", href: "/services/crawl-space-mold-removal" },
    { anchor: "Prattville, AL", href: "/locations/prattville-al" },
    { anchor: "Pike Road, AL", href: "/locations/pike-road-al" },
  ],
  seasonalHeading: "Central Alabama Seasonal Moisture & Mold Watch Calendar",
  seasonalIntro:
    "Mold risk in Montgomery County, Autauga County, and Elmore County shifts noticeably across the calendar year. Staying ahead of these four seasonal pressure windows prevents minor maintenance slips from escalating into multi-room {{link:0}} projects. For baseline federal humidity guidance year-round, always reference the {{link:1}}.",
  seasonalLinks: [
    { anchor: "mold remediation in Montgomery", href: "/services/mold-remediation" },
    {
      anchor: "EPA Brief Guide to Mold, Moisture, and Your Home",
      href: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      external: true,
    },
  ],
  seasons: [
    {
      season: "Spring (March – May)",
      risk: "Severe thunderstorms, wind-driven roof leaks & saturated red clay",
      checklist:
        "Inspect attic ceilings after heavy windstorms for damp valleys or worn pipe boots, clear spring pollen and tree debris from gutters, and verify downspout extensions move storm water at least six feet past foundation walls.",
    },
    {
      season: "Summer (June – August)",
      risk: "Peak Gulf dew points, sweating HVAC ducts & crawl space condensation",
      checklist:
        "Flush primary AC condensate lines with distilled vinegar monthly, check hallway air-handler closets for moisture stains, keep thermostat fans set to AUTO instead of ON, and monitor indoor relative humidity below 50 percent.",
    },
    {
      season: "Fall (September – November)",
      risk: "Tropical-remnant downpours, shoulder-season AC short-cycling & leaf clogs",
      checklist:
        "Clear autumn oak leaves and pine straw off roofs and valleys before winter rains, test bathroom exhaust fans with a tissue check, and watch for clammy indoor air on mild 74-degree rainy days when the AC rarely runs.",
    },
    {
      season: "Winter (December – February)",
      risk: "Cold-surface window condensation, unvented bath steam & slow cold-snap pipe drips",
      checklist:
        "Inspect exposed crawl-space pipes after rare Alabama hard freezes, keep interior closet doors cracked against cold north-facing walls, and check attic decking for frosted or rusted nail tips indicating upward moisture leaks.",
    },
  ],
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "montgomery-humidity-hidden-mold-guide",
    title: "Why Central Alabama Humidity Turns Minor Leaks Into Hidden Mold Within 48 Hours",
    metaTitle: "Montgomery Humidity & 48-Hour Hidden Mold Guide",
    metaDescription:
      "Learn how Central Alabama's dew points turn small plumbing or AC leaks into hidden wall mold in 48 hours—and what Montgomery homeowners should do first.",
    category: "Building Science",
    publishedAt: "2026-09-14",
    readTime: "6 min read",
    author: "River Region Indoor Air Editorial Team",
    image: "/images/drywall-moisture-scan.jpg",
    imageAlt: "Inspector wearing respirator scanning a stained wall with a digital moisture meter in Montgomery AL",
    excerpt:
      "A pinhole pipe drip or backed-up AC condensate pan rarely looks urgent on day one. Here is the exact physics of how Montgomery's humid climate accelerates hidden wall mold—and how to catch it before drywall ruins.",
    sections: [
      {
        heading: "The 24-to-48-Hour Biological Clock Inside Montgomery Walls",
        paragraphs: [
          "Every home in Montgomery—no matter how spotless—contains microscopic mold spores drifting harmlessly indoors from outdoor trees, lawns, and soil. Spores stay dormant until they land on an organic food source with enough available moisture and warmth. Unfortunately, modern home construction provides an abundant banquet: paper-faced gypsum drywall, pine wall studs, plywood subflooring, and cardboard storage boxes are all rich in cellulose.",
          "In cooler, drier regions of the country, a small spill might evaporate harmlessly before fungi wake up. In Central Alabama, however, summer indoor and wall-cavity temperatures sit comfortably in the 70-to-85-degree sweet spot while outdoor dew points hover in the low 70s. Once drywall paper or wood framing stays wet past 24 to 48 hours, spores germinate, extend microscopic root-like hyphae into the cellulose, and begin producing volatile microbial compounds—the classic stale, earthy odor homeowners recognize immediately.",
        ],
      },
      {
        heading: "Five Silent Leaks That Feed Hidden Mold Across Montgomery Neighborhoods",
        paragraphs: [
          "Major burst pipes get immediate attention because water floods the floor. The leaks that generate the largest remediation projects across Old Cloverdale, Dalraida, EastChase, and Pike Road are almost always quiet, concealed drips that run undisturbed for weeks:",
        ],
        bullets: [
          "Clogged AC condensate drain lines dripping slowly into hallway air-handler platforms and adjacent bedroom baseboards.",
          "Worn neoprene plumbing vent boots on shingled roofs letting wind-driven rain trickle down PVC stacks inside interior walls.",
          "Slow-weeping toilet wax rings soaking plywood subflooring underneath vinyl plank or ceramic tile without visible puddles.",
          "Unsealed HVAC supply boots in 130-degree attics sweating onto ceiling drywall every afternoon.",
          "Disconnected bathroom or laundry exhaust ducts venting warm steam straight into attic framing and insulation.",
        ],
      },
      {
        heading: "How to Tell When You Need an Inspection Versus Immediate Remediation",
        paragraphs: [
          "If a leak just occurred today and you dry the wet surface completely within 24 hours using fans and a dehumidifier, mold usually never gets started. When moisture has already lingered past 48 hours—or when paint begins bubbling, baseboards separate from the wall, or a musty smell persists—do not punch random exploratory holes in drywall without containment.",
          "Start with a moisture-meter {{link:0}} if the source is unclear, or move directly to contained {{link:1}} if colonies exceed roughly 10 square feet. Homeowners in neighboring {{link:2}} and {{link:3}} face identical dew-point dynamics and benefit from acting early before framing weakens.",
        ],
      },
      {
        heading: "What to Have Ready When You Tap Call Now",
        paragraphs: [
          "Because speed determines whether a leak stays a small drying job or turns into a full {{link:4}} project, calling directly beats waiting on web forms. Before tapping Call Now, note your Montgomery neighborhood, which room smells musty or feels damp, when you first noticed staining or water, and whether your AC drain pan or roof recently leaked. A local specialist will walk you through immediate safety steps and arrange an on-site moisture assessment.",
          "While you wait for your on-site moisture check, take two simple protective measures: shut off the water source if an active pipe or appliance is dripping, and close the door to the affected room without running box fans directly across visible fungal spots. Keeping spores undisturbed while maintaining moderate indoor air conditioning slows colony expansion, protects clean hallways and bedrooms, and helps your local specialist map the exact wet boundary accurately.",
        ],
      },
    ],
    internalLinks: [
      { anchor: "mold inspection in Montgomery", href: "/services/mold-inspection" },
      { anchor: "mold remediation in Montgomery", href: "/services/mold-remediation" },
      { anchor: "Prattville, AL", href: "/locations/prattville-al" },
      { anchor: "Pike Road, AL", href: "/locations/pike-road-al" },
      { anchor: "mold damage restoration in Montgomery", href: "/services/mold-damage-restoration" },
    ],
    externalLink: {
      anchor: "EPA Brief Guide to Mold, Moisture, and Your Home",
      url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      context:
        "Confirm federal guidance on the critical 24-to-48-hour drying window in the",
    },
  },
  {
    slug: "black-mold-vs-mildew-montgomery-homes",
    title: "Black Mold vs. Surface Mildew in Montgomery Homes: When DIY Stops and Containment Starts",
    metaTitle: "Black Mold vs Mildew in Montgomery Homes | Safety Guide",
    metaDescription:
      "Spot the difference between light bathroom surface mildew and heavy dark mold in Montgomery, AL. Learn why bleach fails on drywall and when to call a pro.",
    category: "Homeowner Safety",
    publishedAt: "2026-10-02",
    readTime: "6 min read",
    author: "River Region Indoor Air Editorial Team",
    image: "/images/ceiling-black-mold-treatment.jpg",
    imageAlt: "Technician in respirator and gloves treating heavy black mold on a ceiling",
    excerpt:
      "Not every dark speck on shower grout is a crisis, yet scrubbing heavy black growth off water-damaged drywall can contaminate clean rooms. Learn where the EPA draws the safety line.",
    sections: [
      {
        heading: "Why Color Alone Never Tells the Full Story",
        paragraphs: [
          "Few household discoveries trigger faster panic than finding dark black patches spreading along a bathroom ceiling, bedroom closet corner, or under-sink cabinet. Online forums routinely label every dark household spot 'toxic black mold' (Stachybotrys chartarum). In reality, several common indoor molds—including Cladosporium, Alternaria, and Aspergillus niger—appear dark brown, charcoal, or black to the naked eye, and only laboratory microscopy can identify the exact genus.",
          "Yet health officials deliver a practical takeaway that matters far more than Latin names: you do not need to panic about color, nor should you ignore heavy growth of any color. Large indoor mold colonies damage building materials and release airborne spores and fragments that can aggravate allergies, asthma, and sinus irritation.",
        ],
      },
      {
        heading: "Surface Mildew on Tile vs. Embedded Mold on Porous Materials",
        paragraphs: [
          "Light surface mildew typically appears flat, powdery, or dotted along non-porous surfaces like glazed shower tile, glass doors, or silicone caulking exposed to daily hot-shower steam. Because non-porous surfaces do not absorb fungal roots, light mildew can often be washed away cleanly with mild detergent, warm water, and improved bathroom exhaust ventilation.",
          "Heavy mold on porous building materials behaves completely differently. Once dark slimy or fuzzy patches penetrate drywall paper, wood trim, ceiling tiles, or closet sheetrock, roots weave deep into the material. Wiping the painted surface with household bleach only bleaches the top pigment white while leaving the root structure alive—and the extra water in bleach actually feeds deeper growth.",
        ],
      },
      {
        heading: "Clear Thresholds for Calling a Montgomery Specialist",
        paragraphs: [
          "Stop DIY scrubbing and seek professional {{link:0}} or {{link:1}} whenever any of these four warning signs apply:",
        ],
        bullets: [
          "Total visible growth spans more than roughly 10 square feet (about a 3-by-3-foot patch) or appears in multiple rooms.",
          "Dark growth sits on porous drywall, ceiling tiles, carpeting, wood studs, or inside an HVAC closet.",
          "Mold followed flooding, sewer backup, or a hidden plumbing leak that soaked framing for more than 48 hours.",
          "Anyone in the household is an infant, elderly, immunocompromised, or managing asthma or chronic respiratory conditions.",
        ],
      },
      {
        heading: "Should You Test Before Calling for Black Mold Removal?",
        paragraphs: [
          "When heavy black mold is visibly growing on soaked drywall, pre-cleanup laboratory swabs rarely change the remediation plan—the damaged sheetrock still needs negative-air containment, safe disposal, structural drying, and leak repair. Save laboratory {{link:2}} for hidden odors, real estate records, or post-remediation clearance verification. Homeowners across Montgomery, {{link:3}}, and {{link:4}} can tap Call Now anytime to describe what they see and get candid guidance.",
          "Before any technician removes a single piece of wallboard, ask them to walk you through three straightforward safeguards: how plastic containment and negative-air HEPA scrubbers will isolate your clean living spaces, how the underlying plumbing, roof, or humidity source will be corrected so dark colonies cannot return next summer, and how wood moisture levels will be verified dry before new drywall or paint ever goes back up.",
        ],
      },
    ],
    internalLinks: [
      { anchor: "black mold removal in Montgomery", href: "/services/black-mold-removal" },
      { anchor: "residential mold removal in Montgomery", href: "/services/residential-mold-removal" },
      { anchor: "mold testing in Montgomery", href: "/services/mold-testing" },
      { anchor: "Millbrook, AL", href: "/locations/millbrook-al" },
      { anchor: "Wetumpka, AL", href: "/locations/wetumpka-al" },
    ],
    externalLink: {
      anchor: "CDC Mold and Health Guidance",
      url: "https://www.cdc.gov/mold-health/",
      context:
        "Read official public health facts on black-colored molds, respiratory symptoms, and safe precautions from",
    },
  },
  {
    slug: "crawl-space-moisture-river-region-alabama",
    title: "Crawl Space Moisture in Montgomery, Prattville, and Wetumpka: Vapor Barriers, Joists, and the Stack Effect",
    metaTitle: "Crawl Space Mold & Moisture in Montgomery AL | Guide",
    metaDescription:
      "Why open crawl space vents worsen summer mold in Montgomery, Prattville, and Wetumpka homes—and how vapor barriers and joist cleanup protect indoor air.",
    category: "Structural Zones",
    publishedAt: "2026-10-21",
    readTime: "7 min read",
    author: "River Region Indoor Air Editorial Team",
    image: "/images/attic-rafter-hepa-cleaning.jpg",
    imageAlt: "Technician HEPA-cleaning and brushing mold off wooden framing in Central Alabama",
    excerpt:
      "If your hardwood floors are cupping or your living room smells earthy every July morning, the culprit is probably right underneath your feet. Here is how Alabama crawl spaces drive whole-home mold.",
    sections: [
      {
        heading: "The Stack Effect: How Under-House Air Ends Up in Your Bedrooms",
        paragraphs: [
          "Many Montgomery homeowners treat the crawl space as an isolated outdoor cavity separated from living quarters by subfloor plywood. Building science proves otherwise. As warm air inside your home rises toward the attic and escapes through ceiling penetrations—a constant upward draft called the stack effect—the lower level of your house pulls replacement air straight up from the crawl space through plumbing holes, floor-register boots, and subfloor seams.",
          "In homes across Old Cloverdale, Capitol Heights, {{link:0}}, and {{link:1}}, up to 40 percent of the indoor air your family breathes on the first floor originates beneath the house. When bare red clay soil evaporates water vapor into dark joists and sagging fiberglass insulation, earthy smells and fungal spores ride that upward air current straight into living rooms and bedrooms.",
        ],
      },
      {
        heading: "Why Open Foundation Vents Backfire During Alabama Summers",
        paragraphs: [
          "Traditional building codes placed open brick or metal vents around foundation perimeters assuming outside breezes would dry damp joists. During a Montgomery July, outside air at 92 degrees and 70 percent relative humidity carries a massive moisture load. When that muggy outdoor air drifts underneath your house and hits 70-degree air-conditioned subflooring and cold AC ductwork, its relative humidity skyrockets past 100 percent—producing liquid condensation droplets directly across wood framing and metal trunks.",
          "Over several summers, wood moisture content climbs above 20 percent, turning joists white, yellow, or dark gray with active fungal growth while swelling hardwood floor planks from underneath.",
        ],
      },
      {
        heading: "Three Pillars of Permanent Crawl Space Mold Control",
        paragraphs: [
          "Scrubbing mold off joists without fixing moisture physics is wasted money. Durable {{link:2}} rests on three coordinated steps:",
        ],
        bullets: [
          "Bulk Water Control First: Clean gutters, extend downspouts six feet away, re-grade low soil pockets, and repair any slow drain-line drips before sealing anything.",
          "Clean Framing & Remove Wet Insulation: Bag out heavy, sagging fiberglass batts trapping moisture against joists, then HEPA-vacuum and clean sound structural lumber.",
          "Continuous Vapor Control & Dehumidification: Cover bare soil with a heavy continuous vapor barrier—or evaluate sealed crawl space encapsulation paired with a dedicated crawl-space dehumidifier.",
        ],
      },
      {
        heading: "Don't Forget the Top Half of the Envelope",
        paragraphs: [
          "Because air travels from crawl space to living space to attic in one continuous vertical column, homeowners in wooded areas like {{link:3}} often pair crawl space work with an attic moisture check or {{link:4}} so neither end of the home is pulling damp air into walls. Tap Call Now to discuss what you are noticing under your floors and arrange an honest under-house inspection.",
          "Taking a quick walk around the outside of your foundation right after the next heavy River Region rainstorm is one of the smartest diagnostic habits any homeowner can build. Look for splash-blocks washing backward toward brick vents, low clay depressions holding puddles next to pier footings, or overflowing gutter corners pouring straight onto crawl-space access doors. Fixing exterior water paths makes every under-house vapor barrier and dehumidifier perform dramatically better for years to come.",
        ],
      },
    ],
    internalLinks: [
      { anchor: "Prattville, AL", href: "/locations/prattville-al" },
      { anchor: "Wetumpka, AL", href: "/locations/wetumpka-al" },
      { anchor: "crawl space mold removal in Montgomery", href: "/services/crawl-space-mold-removal" },
      { anchor: "Deatsville, AL", href: "/locations/deatsville-al" },
      { anchor: "attic mold removal in Montgomery", href: "/services/attic-mold-removal" },
    ],
    externalLink: {
      anchor: "EPA Mold and Moisture Prevention Resources",
      url: "https://www.epa.gov/mold",
      context:
        "Explore federal moisture-control and indoor humidity fundamentals via",
    },
  },
  {
    slug: "preparing-for-mold-assessment-call-checklist",
    title: "What Montgomery Homeowners Should Check Before Calling a Mold Remediation Specialist",
    metaTitle: "Mold Assessment Call Checklist | Montgomery AL Guide",
    metaDescription:
      "Save time and get clearer answers on your phone call. Use this 5-point checklist before calling a Montgomery, AL mold inspection or remediation specialist.",
    category: "Caller Preparation",
    publishedAt: "2026-11-08",
    readTime: "5 min read",
    author: "River Region Indoor Air Editorial Team",
    image: "/images/homeowner-specialist-handshake.jpg",
    imageAlt: "Montgomery homeowner greeting a local mold assessment specialist",
    excerpt:
      "A two-minute phone call gives you faster, better guidance than any online form—especially when you have five quick observations ready. Use this simple pre-call checklist.",
    sections: [
      {
        heading: "Why a Direct Phone Call Beats Filling Out Generic Web Forms",
        paragraphs: [
          "When you spot suspicious dark rings on a hallway ceiling or smell sharp dampness inside a closet, the last thing you want is to submit an online contact form and wait 48 hours for automated sales emails while wood framing stays wet. Speaking directly with a local Montgomery specialist lets you describe your building's exact layout and recent moisture history in real time, so you learn immediately whether you need urgent containment, a diagnostic inspection, or simple ventilation maintenance.",
        ],
      },
      {
        heading: "Five Quick Details to Note Before You Tap Call Now",
        paragraphs: [
          "You do not need technical tools or hazardous climbing to prepare for your call. Simply glance safely at the affected space—without scraping or disturbing visible mold—and jot down these five points:",
        ],
        bullets: [
          "Your City & Neighborhood: Whether you are in Montgomery, Prattville, Millbrook, Wetumpka, Pike Road, or Deatsville, plus approximate home age and foundation type (slab vs. crawl space).",
          "Exact Rooms & Surfaces Affected: Note whether spotting or odor is on drywall, bathroom ceilings, closets, attic decking, crawl-space joists, or commercial drop ceilings.",
          "Rough Area Size: Is it a small palm-sized spot near a vent, half a wall behind a vanity, or widespread across multiple rooms?",
          "Recent Water or Weather Events: Mention any burst hose, AC drain pan backup, roof storm leak, or recent humidity spike—even if the leak happened months ago.",
          "Property Use & Household Sensitivities: Share whether it is an occupied home, rental turnover, real estate closing, or active business, and flag any asthma or respiratory sensitivities.",
        ],
      },
      {
        heading: "Four Smart Questions to Ask Your Matched Local Specialist",
        paragraphs: [
          "Once your matched specialist conducts an on-site moisture evaluation—whether for {{link:0}}, targeted {{link:1}}, or full {{link:2}}—protect yourself by asking four straightforward questions before signing any written scope:",
        ],
        bullets: [
          "Where exactly is the moisture coming from, and what must be repaired so mold does not return?",
          "How will you isolate clean rooms using plastic containment, negative air pressure, and HEPA filtration?",
          "Which porous materials must be removed versus which structural timbers can be cleaned and saved?",
          "How will you verify dryness and completion before rebuilding or painting begins?",
        ],
      },
      {
        heading: "Fast Support Across Every River Region City",
        paragraphs: [
          "Whether you manage an office suite needing phased {{link:3}} or own a family residence in {{link:4}} facing sudden storm leaks, honest communication starts with clear facts. Review your checklist, avoid disturbing active colonies with fans or bleach, and tap Call Now whenever you are ready to talk with a local specialist.",
          "One final tip that saves Montgomery callers unnecessary anxiety: take two or three clear photos of any visible ceiling stain, damp baseboard, or water-heater pan from a safe distance using your phone before calling. Do not scrape drywall or pull back wet carpeting yourself, as that releases dormant spores into clean hallways. Having clear photos and your five-point checklist ready ensures the local specialist who visits your property arrives fully prepared to diagnose the moisture trail and explain your options in plain English.",
        ],
      },
    ],
    internalLinks: [
      { anchor: "mold inspection in Montgomery", href: "/services/mold-inspection" },
      { anchor: "mold remediation in Montgomery", href: "/services/mold-remediation" },
      { anchor: "mold damage restoration in Montgomery", href: "/services/mold-damage-restoration" },
      { anchor: "commercial mold remediation in Montgomery", href: "/services/commercial-mold-remediation" },
      { anchor: "Pike Road, AL", href: "/locations/pike-road-al" },
    ],
    externalLink: {
      anchor: "IICRC Consumer Restoration Standards",
      url: "https://iicrc.org",
      context:
        "Learn what industry-recognized remediation documentation and containment practices look like via",
    },
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
