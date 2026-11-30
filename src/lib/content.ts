/**
 * All website copy, taken from the STELAARC Website Copy Deck v1.0 (30 Nov 2026, sourced from
 * Brochure V.3.4). Never invent facts, stats, testimonials or projects. Lines the deck marks
 * `[CONFIRM]` without supplied wording are deliberately left out until the client answers.
 * Spelling: Indian/British English. "STELAARC" in logos/headings, "Stelaarc" in running text.
 */
import hero from "@/assets/hero.jpg";
import wardrobe from "@/assets/wardrobe.jpg";
import vanity from "@/assets/vanity.jpg";
import tv from "@/assets/tv-unit.jpg";
import storage from "@/assets/storage.jpg";
import commercial from "@/assets/commercial.jpg";

/** A heading split into a plain lead and an emphasised (italic) accent. */
export interface Heading { lead: string; accent: string }

/* ── Site-wide ──────────────────────────────────────────────────────────────── */
export const brand = {
  tagline: "Architecture in Steel.",
  promise: { lead: "Not just designed.", accent: "Considered." },
  secondary: "Timeless luxury, engineered in steel.",
} as const;

export const studioContact = {
  company: "Anugraha Technocrats",
  addressLines: [
    "Avighna Arcade, 2nd Floor, #336A, 6th Main,",
    "MS Ramaiah Enclave, Tumkur Road, Near IKEA Nagasandra,",
    "Bagalugunte, Bengaluru – 560 073",
  ],
  /** Single-line address used on the Enquire side panel. */
  addressShort: "Avighna Arcade, 2nd Floor, #336A, 6th Main, MS Ramaiah Enclave, Tumkur Road, Near IKEA Nagasandra, Bengaluru – 560 073",
  directions: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Avighna Arcade, 6th Main, MS Ramaiah Enclave, Tumkur Road, Nagasandra, Bengaluru 560073"),
  phone: "+91 77 888 18 999",
  tel: "+917788818999",
  whatsapp: "917788818999",
  email: "info@stelaarc.com",
} as const;

export const whatsappMessage = "Hi STELAARC, I'd like to know more about your steel interiors.";
export const whatsappLink = (text: string = whatsappMessage) => `https://wa.me/${studioContact.whatsapp}?text=${encodeURIComponent(text)}`;

export const footerCopy = {
  line: brand.promise,
  bottom: ["© 2026 STELAARC", "A brand of Anugraha Technocrats", "Design · Manufacturing · Installation"],
} as const;

/* ── 1.1 Hero ───────────────────────────────────────────────────────────────── */
export const heroCopy = {
  eyebrow: "STELAARC — Architecture in Steel",
  lines: ["Not just designed.", "Considered."],
  intro: "Modular kitchens, wardrobes and vanities built on food-grade stainless and galvanised steel — waterproof, termite-proof and made to outlast wood by decades.",
  primary: "Explore the collections",
  secondary: "Start a project",
  note: "20+ years of precision metal fabrication · Bengaluru",
} as const;

/* ── 1.2 Trust bar ──────────────────────────────────────────────────────────── */
export const trustBar = [
  "20+ years of manufacturing",
  "SS304 food-grade steel",
  "180+ finishes",
  "25+ year product life",
  "Häfele · Hettich · Blum · Kessebohmer hardware",
] as const;

/* ── 1.3 Material ───────────────────────────────────────────────────────────── */
export const materialStory = {
  eyebrow: "01 — Material",
  title: "Steel inside.",
  accent: "Your finish outside.",
  text: "Wood swells, warps and feeds termites. Steel doesn't. Every STELAARC piece is built on a CNC-fabricated frame of SS304 food-grade stainless steel or galvanised steel, then finished in stone, glass, timber, leather or lacquer — so the structure lasts for generations and the look is entirely yours.",
  cta: "Why steel",
} as const;

export const pillars = [
  { t: "Pristine hygiene", d: "Food-grade SS304 with non-porous surfaces that naturally resist bacteria and stains." },
  { t: "Absolute resilience", d: "100% waterproof, pest-proof and immune to warping or dampness." },
  { t: "Aesthetic fluidity", d: "Over 180 custom textures, powder-coated finishes and metallic shades." },
  { t: "Sustainable legacy", d: "100% recyclable, and engineered to perform flawlessly for generations." },
] as const;

/* ── 1.4 Steel vs Wood ──────────────────────────────────────────────────────── */
export const steelVsWood = {
  eyebrow: "02 — Why Steel",
  title: "Ten years, or",
  accent: "a lifetime.",
  text: "Plywood, MDF, WPC and solid wood all share the same weakness: water. Here's how they compare with steel.",
  columns: ["Ply / MDF / WPC / Wood", "STELAARC Steel"],
  rows: [
    { label: "Moisture resistance", wood: false, steel: true },
    { label: "Fungus & termite resistance", wood: false, steel: true },
    { label: "Hygienic, non-porous surface", wood: false, steel: true },
    { label: "Resale & scrap value", wood: false, steel: true },
    { label: "Free from toxic emissions", wood: false, steel: true },
    { label: "Product life", wood: "Up to 10 years", steel: "25+ years" },
  ] as { label: string; wood: boolean | string; steel: boolean | string }[],
  footnote: "Product life is indicative and depends on use and care.",
  cta: "See the full comparison",
};

/* ── 1.5 / 4 Kitchen collections ────────────────────────────────────────────── */
export type FinishFilter = "Stone" | "Glass" | "Lacquer & PU" | "Wood-look" | "Value";
export const collectionFilters = ["All", "Stone", "Glass", "Lacquer & PU", "Wood-look", "Value"] as const;

export interface Collection {
  slug: string;
  name: string;
  short: string;
  chip: string;
  line: Heading;
  body: string;
  specs: [string, string][];
  filters: FinishFilter[];
  image: string;
  pos: string;
}

const ssOrGi = "SS304 food-grade stainless steel or galvanised steel (1 / 0.8 mm), carcass and shutter";
const hardware = "Häfele / Hettich / Blum / Kessebohmer";

/** Images are illustrative crops of existing photography until collection photography is supplied. */
export const kitchenCollections: Collection[] = [
  {
    slug: "stelaporcela", name: "StelaPorcela", short: "Built in steel, crowned in porcelain.", chip: "3.5 mm Italian porcelain · 60+ shades",
    line: { lead: "Culinary masterpieces.", accent: "Built in steel, crowned in porcelain." },
    body: "The weight and texture of stone, without the weight or the fragility. A 3.5 mm Italian porcelain tile fascia over a steel shutter, in more than 60 shades.",
    specs: [["Material", ssOrGi], ["Shutter", "19 mm honeycomb-sandwiched solid panel"], ["Finish", "Steel shutter with 3.5 mm Italian porcelain tile fascia (stone finish)"], ["Colours", "60+ shades"], ["Hardware", hardware]],
    filters: ["Stone"], image: hero, pos: "62% 80%",
  },
  {
    slug: "stelavetro", name: "StelaVetro", short: "The reflection of luxury.", chip: "4 mm Saint-Gobain lacquered glass · 40+ shades",
    line: { lead: "High-end gloss, premium glamour.", accent: "The reflection of luxury." },
    body: "Built in steel, finished in glass. A 4 mm Saint-Gobain lacquered-glass fascia gives a deep, mirror-like surface that is easy to keep pristine.",
    specs: [["Material", ssOrGi], ["Shutter", "19 mm honeycomb-sandwiched solid panel"], ["Finish", "Steel shutter with 4 mm Saint-Gobain lacquered-glass fascia"], ["Colours", "40+ shades"], ["Hardware", hardware]],
    filters: ["Glass"], image: hero, pos: "36% 55%",
  },
  {
    slug: "stelamatrix", name: "StelaMatrix", short: "Honeycomb core. Built never to warp, flex or fail.", chip: "Aluminium honeycomb · Unlimited RAL shades",
    line: { lead: "Aerospace strength, structural integrity.", accent: "Built never to warp, flex or fail." },
    body: "An aluminium honeycomb core — the same principle used in aircraft panels — sandwiched in steel and finished in PU. Choose any RAL colour, in gloss or matt.",
    specs: [["Material", ssOrGi], ["Shutter", "19 mm aluminium honeycomb-sandwiched solid panel"], ["Finish", "Steel shutter with PU-coated surface"], ["Colours", "Unlimited RAL shades, glossy or matt PU"], ["Hardware", hardware]],
    filters: ["Lacquer & PU"], image: hero, pos: "78% 50%",
  },
  {
    slug: "stelatimber", name: "StelaTimber", short: "The warmth of timber. The soul of steel.", chip: "Wood-sublimation finish",
    line: { lead: "The flawless illusion.", accent: "The warmth of timber, the soul of steel." },
    body: "Wood grain sublimated directly onto steel. It looks and feels like timber — and never swells, splits or attracts termites.",
    specs: [["Material", "Stainless steel or galvanised steel (1 / 0.8 mm)"], ["Shutter", "19 mm honeycomb-sandwiched solid panel"], ["Finish", "Wood-sublimation finish on stainless steel and GI"]],
    filters: ["Wood-look"], image: storage, pos: "30% 40%",
  },
  {
    slug: "stelarustica", name: "StelaRustica", short: "The warmth of yesterday. The strength of steel for tomorrow.", chip: "Vintage-style · Any colour",
    line: { lead: "Old-world charm, heritage luxury.", accent: "The warmth of yesterday, the strength of steel for tomorrow." },
    body: "Vintage-style shutters with the proportions of a classic kitchen, built on a steel frame and finished in any colour you choose.",
    specs: [["Material", "SS304 food-grade stainless steel or GI (1 / 0.8 mm)"], ["Shutter", "19 mm PUF-sandwiched, vintage style"], ["Finish", "PU and powder coat, in any colour"]],
    filters: ["Lacquer & PU"], image: hero, pos: "12% 60%",
  },
  {
    slug: "stelacrilique", name: "StelaCrilique", short: "Liquid sheen, solid steel.", chip: "Gloss · Matt · Acrylic",
    line: { lead: "Modern sheen, accessible elegance.", accent: "Liquid sheen, solid steel." },
    body: "Clean, contemporary surfaces in gloss, matt or acrylic — in metallic and non-metallic shades — over a 1 mm steel carcass.",
    specs: [["Material", "1 mm carcass in stainless steel or galvanised steel"], ["Shutter", "19 mm PUF-sandwiched solid panel"], ["Finish", "Glossy / matt / acrylic, in metallic and non-metallic shades"]],
    filters: ["Lacquer & PU"], image: tv, pos: "50% 75%",
  },
  {
    slug: "stelavarde", name: "StelaVärde", short: "The luxury of steel, made attainable.", chip: "Epoxy powder-coated",
    line: { lead: "Smart luxury.", accent: "The luxury of steel, made attainable." },
    body: "Everything that makes steel better than wood — waterproof, termite-proof, built to last — in our most accessible collection.",
    specs: [["Material", "Galvanised steel carcass (1 / 0.8 mm)"], ["Shutter", "19 mm PUF-sandwiched solid panel"], ["Finish", "Epoxy powder coat"]],
    filters: ["Value"], image: commercial, pos: "15% 55%",
  },
];

export const kitchensSection = {
  eyebrow: "03 — Kitchen Collections",
  title: "Industrial strength.",
  accent: "Architectural elegance.",
  text: "Seven kitchen collections, one steel standard. Choose the face; the frame is always steel.",
  cta: "Explore all kitchens",
} as const;

/* ── 1.6 Beyond the kitchen ─────────────────────────────────────────────────── */
export const beyondKitchen = {
  eyebrow: "04 — Beyond the Kitchen",
  title: "The same steel,",
  accent: "in every room.",
  cards: [
    { name: "Stellarmoire Wardrobes", text: "Architectural. Refined. Enduring. Sliding, swing-door and walk-in wardrobes built in steel and finished to match your interior.", link: "Explore wardrobes", to: "/collections/wardrobes", image: wardrobe },
    { name: "StelaAqua Bath Vanities", text: "100% water-resistant. 100% luxurious. The bathroom vanity built to outlast constant humidity.", link: "Explore vanities", to: "/collections/vanities-credenzas", hash: "stelaaqua", image: vanity },
    { name: "StelaGrand Dining Credenzas", text: "The centrepiece of hospitality. Architectural steel for the room where guests gather.", link: "Explore credenzas", to: "/collections/vanities-credenzas", hash: "stelagrand", image: commercial },
  ],
  strip: "We also design TV units, storage, full-home and commercial interiors.",
  stripCta: "Talk to us",
} as const;

/* ── 1.7 Finishes ───────────────────────────────────────────────────────────── */
export const finishes = {
  eyebrow: "05 — Finishes",
  title: "180+ finishes.",
  accent: "One frame.",
  text: "Steel is the structure, not the look. Choose the surface that suits your home.",
  families: [
    { t: "Wooden", n: "40+ varieties", d: "The grain of timber, without the termites." },
    { t: "PU & Glass", n: "60+ shades", d: "Gloss, matt and lacquered glass in every tone." },
    { t: "Stone", n: "40+ varieties", d: "Porcelain and stone looks with steel underneath." },
    { t: "Leather", n: "40+ varieties", d: "Soft texture on a structure that never softens." },
  ],
  cta: "Request finish samples",
  /** Pre-filled WhatsApp request for samples. */
  ctaMessage: "Hi STELAARC, I'd like to request finish samples.",
} as const;

/* ── 1.8 Advantage ──────────────────────────────────────────────────────────── */
export const advantage = {
  eyebrow: "06 — The Stelaarc Advantage",
  title: "Built like machinery.",
  accent: "Finished like furniture.",
  points: [
    { icon: "years", b: "20+ years", r: "of manufacturing experience" },
    { icon: "drop", b: "Waterproof & rustproof", r: "products" },
    { icon: "shield", b: "Free from fungus & termites", r: "" },
    { icon: "cnc", b: "CNC-fabricated", r: "modular construction" },
    { icon: "quiet", b: "Noiseless", r: "operation" },
    { icon: "sparkle", b: "Maintenance-free", r: "for everyday life" },
    { icon: "precision", b: "Unmatched quality", r: "and precision" },
    { icon: "panel", b: "Heavy-duty panels", r: "and sturdy fittings" },
  ],
} as const;
export type AdvantageIcon = (typeof advantage.points)[number]["icon"];

/* ── 1.9 Craft ──────────────────────────────────────────────────────────────── */
export const factoryStory = {
  eyebrow: "07 — Craft",
  title: "From the drawing board",
  accent: "to our own factory floor.",
  text: "Two decades of precision metal fabrication sit behind every STELAARC piece. Because we design, manufacture and install ourselves, nothing gets lost between suppliers.",
  cta: "How we build",
} as const;

export const processSteps = [
  { n: "01", t: "Listen", d: "We start with your space, your routines and the realities of the site." },
  { n: "02", t: "Design", d: "Layouts, finishes and fittings drawn for your room and refined with you." },
  { n: "03", t: "Manufacture", d: "CNC-cut, fabricated and finished in our own facility." },
  { n: "04", t: "Install", d: "Our own team installs on site — what was drawn is what's delivered." },
] as const;

/* ── 1.11 FAQ ── questions whose answers the deck leaves as [CONFIRM] are omitted. */
export const faq = {
  eyebrow: "09 — Questions",
  title: "What people",
  accent: "ask us first.",
  items: [
    { q: "Will a steel kitchen rust?", a: "No. Stainless steel SS304 is the international food-grade standard, and galvanised steel is zinc-protected and powder-coated. Both are built to be waterproof and rustproof." },
    { q: "Does a steel kitchen look industrial or cold?", a: "Only the frame is steel. What you see is porcelain, lacquered glass, wood-finish, leather-finish or PU in over 180 options." },
    { q: "Is it noisy?", a: "No. Shutters are 19 mm sandwiched solid panels — honeycomb or PUF-filled — which absorb sound, and every unit is built for noiseless operation." },
    { q: "How long does it last?", a: "Steel interiors are built for a product life of 25+ years, compared with up to 10 for ply, MDF and wood." },
    { q: "What's the difference between stainless steel and galvanised steel?", a: "SS304 stainless steel is food-grade throughout and our premium choice. Galvanised steel (GI) is zinc-coated steel that is strong, rust-resistant and more economical. Most collections are available in both, in 1 mm or 0.8 mm thickness." },
  ],
} as const;

/* ── 1.12 Brochure ──────────────────────────────────────────────────────────── */
export const brochure = {
  title: "Take the collection",
  accent: "with you.",
  text: "Get the full STELAARC brochure on WhatsApp — every collection, finish and specification.",
  field: "Your WhatsApp number",
  cta: "Send me the brochure",
  small: "We'll only use your number to send the brochure and follow up once.",
  message: (n: string) => `Hi STELAARC, please send me the brochure on WhatsApp. My number: ${n}`,
} as const;

/* ── 1.13 Closing CTA ───────────────────────────────────────────────────────── */
export const closingCta = {
  eyebrow: "Begin",
  title: "Let's build something",
  accent: "considered.",
  text: "Tell us about your space. We'll come back within one working day.",
  primary: "Start a project",
  secondary: "WhatsApp the studio",
} as const;

/* ── 2. Studio ──────────────────────────────────────────────────────────────── */
export const studioPage = {
  hero: { eyebrow: "The Studio", title: "Two decades in steel.", accent: "Now in your home.", intro: "Stelaarc is built on over twenty years of precision metal fabrication. We bring that heritage of engineering directly into living spaces." },
  belief: {
    eyebrow: "What we believe", title: "True luxury", accent: "is permanent.",
    text: "That's why we replace vulnerable wood with 100% waterproof, pest-proof, food-grade steel frameworks — and craft bespoke modular kitchens and architectural interiors around them. Industrial-grade durability, united with sophisticated design: a pristine, sustainable legacy engineered to perform for generations.",
  },
  values: [
    { n: "01", t: "Engineering first", d: "Twenty years of fabrication taught us what lasts. We design only what we know can be built well." },
    { n: "02", t: "Listening", d: "Every project begins with how you live, cook and store." },
    { n: "03", t: "Made to measure", d: "Nothing is off the shelf. Each piece is drawn and made for its room." },
    { n: "04", t: "One accountable team", d: "Design, manufacturing and installation sit with us, so the drawing is the result." },
  ],
  audiences: [
    { title: "Homeowners", text: "For homes that want interiors made to last, not to be replaced in ten years." },
    { title: "Architects & Interior Designers", text: "A fabrication partner that understands design intent and has the factory to build it precisely." },
    { title: "Builders & Developers", text: "Steel kitchens and wardrobes that withstand handover, humidity and time — delivered at project scale." },
    { title: "Hospitality", text: "Dining credenzas and vanities built for daily, demanding use." },
  ],
} as const;

/* ── 3. Why Steel ───────────────────────────────────────────────────────────── */
export const whySteelPage = {
  hero: { eyebrow: "Why Steel", title: "Built once.", accent: "Built for good.", intro: "Kitchens live with water, heat and food every day. Wood-based boards were never meant for that. Steel is." },
  foodGrade: { eyebrow: "Food-grade by standard", title: "The material", accent: "professional kitchens trust.", text: "Stainless steel is the internationally recognised food-grade standard — the reason it's used in hospitals and commercial kitchens. It is biologically neutral, non-porous and effortlessly clean, making it the natural choice for a modern luxury kitchen." },
  sustainability: { eyebrow: "Sustainability", title: "100% recyclable.", accent: "Zero compromise.", text: "Steel keeps its value. It lasts beyond 25 years, carries scrap value at end of life, and is fully recyclable — while ply and MDF end up in landfill." },
  grades: {
    eyebrow: "Stainless or galvanised?",
    columns: ["SS304 Stainless Steel", "Galvanised Steel (GI)"],
    rows: [
      ["Best for", "Premium kitchens, wet areas", "Value-focused projects"],
      ["Food-grade", "Yes", "Coated"],
      ["Thickness", "1 mm / 0.8 mm", "1 mm / 0.8 mm"],
      ["Available in", "All collections except StelaVärde", "All collections"],
    ],
  },
  cta: { lead: "See it in person.", button: "Book a visit" },
} as const;

/* ── 4. Kitchens page ───────────────────────────────────────────────────────── */
export const kitchensPage = {
  hero: { eyebrow: "Kitchen Collections", title: "Our elite", accent: "kitchen collections.", intro: "Industrial strength meets architectural elegance. Every collection shares the same steel frame and 19 mm solid shutters; what changes is the face you live with." },
} as const;

/* ── 5. Wardrobes ───────────────────────────────────────────────────────────── */
export const wardrobesPage = {
  hero: { eyebrow: "Stellarmoire", title: "Redefining", accent: "modern wardrobes.", intro: "Architectural. Refined. Enduring. Stellarmoire reimagines the steel wardrobe — industrial-grade durability with elite, modern finishes, for people who won't compromise on strength or style." },
  series: [
    { slug: "constellation", name: "The Constellation Series", type: "Sliding", line: "The ultimate family organiser.", body: "Smooth-gliding tracks and bespoke finishes in a sliding wardrobe that blends architectural elegance with maximum space efficiency.", cta: "Enquire about Constellation", enquiry: "Constellation (sliding wardrobe)", image: wardrobe, pos: "center" },
    { slug: "nebula", name: "The Nebula Series", type: "Swing door", line: "Compact luxury.", body: "Designed to maximise space without sacrificing depth. Swing-door storage that is fully customisable inside and out, with shutter finishes to complement your interior.", cta: "Enquire about Nebula", enquiry: "Nebula (swing-door wardrobe)", image: storage, pos: "center" },
    { slug: "infinity", name: "The Infinity Walk-In", type: "Walk-in", line: "Tailored to your space.", body: "Custom configurations with open metal shelving, luxury accessories and ambient LED lighting tracks — an elite walk-in closet experience.", cta: "Enquire about Infinity", enquiry: "Infinity (walk-in wardrobe)", image: wardrobe, pos: "80% 40%" },
  ],
  strip: { label: "Why a steel wardrobe", points: ["No termites", "No damp smell in monsoon", "No sagging shelves", "Finishes in 180+ options"] },
} as const;

/* ── 6. Vanities & credenzas ────────────────────────────────────────────────── */
export const vanitiesPage = {
  hero: { eyebrow: "Luxury Vanities & Credenzas", title: "Where water lives,", accent: "steel belongs." },
  aqua: {
    slug: "stelaaqua", name: "StelaAqua", kind: "Bath vanities", line: { lead: "100% water-resistant.", accent: "100% luxurious." },
    // Softened from the brochure's "The only bathroom vanity…" as the deck recommends (absolute claim).
    body: "Where high-end spa design meets rust-proof steel. A bathroom vanity built to outlast constant humidity.",
    points: [["Durability", "Immune to moisture. Flawless in design."], ["Maintenance", "Wipe-clean brilliance."], ["Character", "Indestructible sophistication."]],
    cta: "Enquire about StelaAqua", image: vanity,
  },
  grand: {
    slug: "stelagrand", name: "StelaGrand", kind: "Dining hall credenzas", line: { lead: "The centrepiece", accent: "of hospitality." },
    body: "Where fine dining meets flawless steel engineering. A bold statement for your guests — and first impressions that last as long as the steel does.",
    cta: "Enquire about StelaGrand", image: commercial,
  },
} as const;

/* ── 7. Craft page ──────────────────────────────────────────────────────────── */
export const craftPage = {
  hero: { eyebrow: "Craft", title: "Drawn by us.", accent: "Made by us.", intro: "Twenty years of precision metal fabrication, now applied to the rooms you live in." },
  factory: {
    eyebrow: "In our factory", title: "Control from", accent: "raw sheet to final fit.",
    text: "Every carcass is CNC-fabricated for precision and consistency. Shutters are 19 mm sandwiched solid panels — honeycomb or PUF-filled — so they stay flat and quiet for decades. Because it's our factory, we can customise dimensions, internals and finishes to the millimetre, and stand behind the result.",
  },
  points: [
    { t: "Precise", d: "CNC fabrication means every module fits the first time." },
    { t: "Heavy-duty", d: "Steel carcasses and sturdy fittings carry real weight without sagging." },
    { t: "Accountable", d: "One team from drawing to installation." },
  ],
} as const;

/* ── 8. Enquire ─────────────────────────────────────────────────────────────── */
export const enquireCopy = {
  hero: { eyebrow: "Enquire", title: "Start a project.", accent: "Let's consider it together.", intro: "Whether it's a single vanity or a whole home, we begin by understanding your space." },
  roles: ["Homeowner", "Architect / Designer", "Builder / Developer", "Hospitality", "Other"],
  interests: ["Modular Kitchen", "Wardrobe", "Bath Vanity", "Dining Credenza", "Not sure yet"],
  collections: ["StelaPorcela", "StelaVetro", "StelaMatrix", "StelaTimber", "StelaRustica", "StelaCrilique", "StelaVärde", "Help me choose"],
  channels: ["Call", "WhatsApp", "Email"],
  placeholder: "e.g. L-shaped kitchen, 10 × 8 ft, new apartment in Hebbal, moving in by March.",
  submit: "Send enquiry",
  under: "We reply within one working day. Your details are never shared.",
  errors: {
    name: "Please tell us your name.",
    phone: "Please enter a 10-digit mobile number.",
    email: "That email doesn't look right.",
    interests: "Choose at least one — or \"Not sure yet\".",
  },
  success: {
    eyebrow: "Thank you", title: "Your enquiry is with us.",
    text: "Someone from the studio will call or WhatsApp you within one working day. In the meantime, have a look at the brochure.",
    primary: "Download the brochure", secondary: "Back to collections",
  },
} as const;

/* ── 9. 404 ─────────────────────────────────────────────────────────────────── */
export const notFoundCopy = {
  eyebrow: "404", title: "This page didn't", accent: "make the cut.",
  text: "The page you're looking for has moved or never existed. The steel, however, is still here.",
  cta: "Back to home",
} as const;

/* ── 10/11. Meta ────────────────────────────────────────────────────────────── */
export const SITE_URL = "https://stelaarc.preview.forareason.in";
export const shareCopy = {
  title: "STELAARC — Architecture in Steel",
  description: "Waterproof, termite-proof steel modular kitchens, wardrobes and vanities. Designed and made in Bengaluru.",
  image: `${SITE_URL}/og-image.png`,
} as const;
