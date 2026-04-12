import { BadgeCheck, ShieldCheck, MapPin, PhoneCall, Award } from "lucide-react";

export const BUSINESS = {
  name: "Lucas Construction",
  owner: "Patrick Lucas",
  tagline: "Terre Haute’s Exterior & Construction Experts",
  phone: "812-264-6743",
  email: "PatLucas1978@gmail.com",
  address: "2671 E Dallas Dr",
  city: "Terre Haute",
  state: "IN",
  zip: "47802",
  location: "Terre Haute, Indiana",
  siteUrl: "https://lucasconstructionin.com",
  googleMaps: "https://www.google.com/maps/place/Terre+Haute,+IN",
  serviceAreas: [
    "Terre Haute",
    "Brazil",
    "Clinton",
    "West Terre Haute",
    "Seelyville",
    "Paris, IL",
    "Sullivan",
    "Greencastle",
  ],
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services/roofing", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

import type React from "react";

type IconRef = React.ComponentType<React.SVGProps<SVGSVGElement>>;

export const TRUST_POINTS: { title: string; icon: IconRef; description: string }[] = [
  { title: "5-Star Rated", icon: BadgeCheck, description: "Local reviews for craftsmanship and service." },
  { title: "Licensed & Insured", icon: ShieldCheck, description: "Fully covered crews on every project." },
  { title: "Locally Owned", icon: MapPin, description: "Proudly serving Wabash Valley homeowners." },
  { title: "A+ BBB Rating", icon: Award, description: "Recognized for uncompromising integrity and absolute client commitment." },
  { title: "Free Estimates", icon: PhoneCall, description: "Fast scheduling with clear, written proposals." },
];

export type ServiceEntry = {
  slug: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  highlight: boolean;
  image: string;
  thumbnail: string;
  focalPoint?: { x: number; y: number };
  fullIntro?: string;
  whatWeDo?: string[];
  process?: string[];
  materials?: string[];
  typicalTimeline?: string;
  maintenance?: string[];
};

export const SERVICES: ServiceEntry[] = [
  {
    slug: "roofing",
    title: "Roofing & Exteriors",
    description: "Precision roof replacements, repairs, gutters, and siding built to weather the Midwest with documented scopes and daily photo updates.",
    cta: "Book roofing assessment",
    href: "/services/roofing",
    highlight: true,
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2000&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800&auto=format&fit=crop",
    focalPoint: { x: 50, y: 35 },
    fullIntro: "A reliable roof and properly detailed exterior are the first line of defense against storms, moisture, and long-term wear. We replace and repair roofs using impact-rated shingles, correct underlayment, step flashing, and properly sized ventilation to extend shingle life and avoid leaks. We also install and coordinate siding, trim, and gutters so the whole envelope works together.",
    whatWeDo: [
      "Full tear-off and single-layer replacements with Class 3/4 shingle options",
      "Emergency storm tarping and insurance claim documentation",
      "Gutters, downspouts, and seamless systems sized for heavy rainfall",
      "Fiber cement and insulated vinyl siding with flashing, housewrap, and kick-out flashing",
    ],
    process: [
      "Site assessment & moisture check (photos & scope)",
      "Materials selection & firm estimate",
      "Build day(s): protection, daily cleanup, magnet sweep",
      "Final walkthrough, photos, and warranty registration",
    ],
    materials: [
      "Laminated architectural shingles, impact-rated options",
      "Synthetic underlayments & ice-and-water shield",
      "Fiber cement and PVC/fiber-cement trim",
    ],
    typicalTimeline: "Small repairs: 1–2 days; Replacements: 1–3 days; Siding projects: 3–7+ days",
    maintenance: [
      "Annual inspections",
      "Gutter cleaning twice a year",
      "Fastener checks after major storms",
    ],
  },
  {
    slug: "additions",
    title: "Remodels & Additions",
    description: "Kitchens, baths, expansions, and full-home updates delivered with protected landscapes and milestone-based checklists.",
    cta: "Plan your remodel",
    href: "/services/additions",
    highlight: false,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2000&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
    focalPoint: { x: 50, y: 40 },
    fullIntro: "Whether you’re expanding a kitchen, adding a primary suite, or finishing a basement, remodeling work should improve day-to-day living without disrupting it. We coordinate mechanicals, finishes, and schedules to minimize downtime, protect the remainder of your home, and deliver predictable milestones.",
    whatWeDo: [
      "Complete kitchen and bath remodels, second-story additions, and garage-to-living conversions",
      "Permit pull, inspector coordination, and multi-trade scheduling",
      "Daily protection (ram board, dust walls), site management, and homeowner communication",
    ],
    process: [
      "Design & preliminary budget",
      "Final scope, permit filings, and long-lead ordering",
      "Build with daily updates and cleanliness controls",
      "Final walkthrough, documentation, and care guide",
    ],
    materials: [
      "Quartz counters, solid-surface shower pans",
      "Cabinetry: semi-custom or full custom",
      "Durable tile and hardware selections",
    ],
    typicalTimeline: "Kitchen remodel: 4–8 weeks; Bath remodel: 2–4 weeks; Additions: multiple months",
    maintenance: ["Owner packet with appliance manuals and finish schedules"],
  },
  {
    slug: "new-construction",
    title: "New Construction",
    description: "From foundation to finishes, turnkey builds with transparent milestones, staged inspections, and photo logging.",
    cta: "Discuss your build",
    href: "/services/new-construction",
    highlight: false,
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop",
    focalPoint: { x: 50, y: 45 },
    fullIntro: "Building new allows you to shape function, energy performance, and finish quality from the start. We manage the full build process—site prep, foundations, framing, mechanicals, and finishes—with transparent milestones and regular owner updates.",
    whatWeDo: [
      "Turnkey new homes, ADUs, and small residential builds",
      "Subcontractor management, scheduling, and inspections",
      "Energy and code-compliant envelope assemblies",
    ],
    process: [
      "Budgeting & site assessment",
      "Construction documents & permitting",
      "Build phases (foundation → framing → rough trades → finishes)",
      "Closeout with systems orientation & warranty transfer",
    ],
    materials: ["Foundations sized to soil/frost considerations", "Energy-minded framing and insulation packages"],
    typicalTimeline: "Small custom home: 6–9 months (subject to scope and weather)",
    maintenance: ["Systems orientation and warranty transfer documentation"],
  },
  {
    slug: "decks",
    title: "Deck Building",
    description: "Composite and wood decks engineered for Indiana seasons, integrated lighting, and year-round entertaining.",
    cta: "Design your deck",
    href: "/services/decks",
    highlight: false,
    image: "https://images.unsplash.com/photo-1505086588267-31fa0c655b3d?q=80&w=2000&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1505086588267-31fa0c655b3d?q=80&w=800&auto=format&fit=crop",
    focalPoint: { x: 50, y: 45 },
    fullIntro: "Well-built decks increase enjoyment and property value. We design and build composite or wood decks sized and detailed for frost, drainage, and your entertaining needs. Our builds include hidden-fastener options, durable rails, and low-voltage lighting for safety and ambiance.",
    whatWeDo: [
      "Custom deck design, composite or pressure-treated wood, rail systems",
      "Lighting, railings (aluminum, cable, glass), and under-deck drainage",
      "Pergolas, stairs, and integrated planter/bench details",
    ],
    process: [
      "Site review & footing design",
      "Material selection & layout approval",
      "Framing, decking, and rail installation",
      "Finish lighting, cleanup, and final inspection",
    ],
    materials: ["Composite decking with hidden fasteners", "Stainless or coated fasteners for wood decks"],
    typicalTimeline: "Small deck: 3–7 days; Larger custom decks: 1–3 weeks",
    maintenance: ["Composite: low maintenance; wood: annual checks and staining as needed"],
  },
  {
    slug: "kitchen-bath-remodels",
    title: "Kitchen & Bath Remodels",
    description: "Custom kitchens and baths with open flow, storage, and performance ventilation tuned to everyday living.",
    cta: "Book a design consult",
    href: "/services/kitchen-bath-remodels",
    highlight: false,
    image: "https://images.unsplash.com/photo-1556910103-1c02745a828b?q=80&w=2000&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1556910103-1c02745a828b?q=80&w=800&auto=format&fit=crop",
    focalPoint: { x: 50, y: 45 },
    fullIntro: "Kitchens and bathrooms return strong value when you choose timeless materials, efficient layouts, and proper ventilation. We balance aesthetics and durability—quartz counters, full-height tile backsplashes, quiet ducted fans, and accessible storage—so the space works for everyday life and future buyers.",
    whatWeDo: [
      "Full kitchen and bathroom remodels, cabinetry installs, plumbing and electrical upgrades",
      "Ventilation upgrades (properly sized, ducted fans), lighting design, and cabinetry hardware",
    ],
    process: [
      "Design & material selections",
      "Permit and rough-in trades",
      "Cabinet & finish installations",
      "Final plumbing/electrical hook-ups and owner orientation",
    ],
    materials: ["Quartz or natural stone counters", "Porcelain tile and solid-surface shower pans"],
    typicalTimeline: "Bathroom: 2–4 weeks; Kitchen: 4–8 weeks",
    maintenance: ["Care instructions, spare finishes, and maintenance contacts"],
  },
  {
    slug: "patios",
    title: "Patios & Outdoor Living",
    description: "Patios, hardscapes, and fire features built for entertaining across every season with engineered drainage.",
    cta: "Design your patio",
    href: "/services/patios",
    highlight: false,
    image: "https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?q=80&w=2000&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?q=80&w=800&auto=format&fit=crop",
    focalPoint: { x: 50, y: 45 },
    fullIntro: "Whether you want a simple paver patio or a complete outdoor living area with a fire pit, cooking wall, and lighting, we design outdoor spaces that perform in Indiana weather and fit your yard. Proper drainage, grading, and durable materials keep patios level and usable year after year.",
    whatWeDo: [
      "Paver patios, concrete slabs, seat walls, fire features, and integrated lighting",
      "Drainage solutions and grading to protect foundations",
      "Outdoor kitchens and pergola/cover options",
    ],
    process: [
      "Site review and grading plan",
      "Material selection and layout approval",
      "Excavation, base prep, and installation",
      "Finish work, sealing (if requested), and final cleanup",
    ],
    materials: ["Interlocking pavers, natural stone, broom-finished concrete"],
    typicalTimeline: "Small patio: 2–5 days; Larger outdoor living: 1–3 weeks",
    maintenance: ["Sealing if requested; seasonal debris removal"],
  },
  {
    slug: "custom-cabinets",
    title: "Custom Cabinets",
    description: "Built-in cabinetry, storage walls, and bespoke millwork with dovetail drawers, hidden hinges, and thoughtful hardware.",
    cta: "Customize your cabinets",
    href: "/services/custom-cabinets",
    highlight: false,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2000&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop",
    focalPoint: { x: 50, y: 35 },
    fullIntro: "Custom cabinetry maximizes storage, tidies sightlines, and ties a remodel together. We design built-ins, pantry walls, and bathroom vanities to match your finish choices and functional needs, fabricating locally or partnering with trusted cabinetmakers to achieve precise fits.",
    whatWeDo: [
      "Full custom cabinetry, semi-custom lines, and retrofit inserts",
      "Built-in media walls, mudroom storage, and pantry systems",
      "Coordination with countertops, appliances, and finish carpentry",
    ],
    process: [
      "Measure & design (3D or elevation views as needed)",
      "Shop drawings & approvals",
      "Fabrication & on-site installation",
      "Punchlist and final adjustments",
    ],
    materials: ["Solid-wood faces, painted MDF, melamine interiors, dovetail drawers"],
    typicalTimeline: "Custom cabinets: 4–8 weeks; Semi-custom/retrofit: 2–4 weeks",
    maintenance: ["Soft-close hardware checks and touch-up instructions"],
  },
];

export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1556910103-1c02745a828b?q=80&w=2500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?q=80&w=2500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2500&auto=format&fit=crop",
];

export type ProjectEntry = {
  title: string;
  location: string;
  focalPoint?: { x: number; y: number };
  image: string;
  category: string;
  summary: string;
  year: string;
};

export const PROJECTS: ProjectEntry[] = [
  {
    title: "Impact-resistant roof replacement",
    location: "Terre Haute, IN",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=1400&q=80",
    category: "Roof Replacement",
    summary: "Whole-roof tear-off, Class 4 shingles, ice/water shield, and aluminum gutters with daily magnetic sweeps so the yard stays clean.",
    year: "2025",
  },
  {
    title: "Fiber cement siding upgrade",
    location: "Brazil, IN",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80",
    category: "Exteriors",
    summary: "Board-and-batten fiber cement panels, custom trims, and painted fascia—sealed seams and vented soffits keep moisture out for decades.",
    year: "2024",
  },
  {
    title: "Modern kitchen + addition",
    location: "Clinton, IN",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80",
    category: "Remodel",
    summary: "Open-concept addition with floating island, walk-in pantry, and custom cabinetry—electrical, plumbing, and trim all documented in the daily log.",
    year: "2025",
  },
  {
    title: "Composite deck with lighting",
    location: "Seelyville, IN",
    image: "https://images.unsplash.com/photo-1505086588267-31fa0c655b3d?auto=format&fit=crop&w=1400&q=80",
    focalPoint: { x: 50, y: 45 },
    category: "Decks",
    summary: "Multi-level composite deck with hidden fasteners, integrated lighting, and custom rail details built for fall gatherings.",
    year: "2024",
  },
  {
    title: "Patio & paver installation",
    location: "Vigo County, IN",
    image: "https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?auto=format&fit=crop&w=1400&q=80",
    focalPoint: { x: 50, y: 40 },
    category: "Patio",
    summary: "Paver patio with fire feature, integrated lighting, and engineered drainage.",
    year: "2023",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Roof Replacement",
    quote: "Lucas Construction finished our roof in a day, kept the yard spotless, and the new gutters look fantastic. Clear communication from start to finish.",
  },
  {
    name: "David & Erin L.",
    role: "Kitchen + Addition",
    quote: "They hit every milestone and kept us in the loop with photos. The addition blends seamlessly with the original home.",
  },
  {
    name: "Marcus J.",
    role: "Deck Build",
    quote: "The crew was meticulous—hidden fasteners, perfect railing lines, and built-in lighting that makes evenings outside amazing.",
  },
];

export const PROCESS_STEPS = [
  { title: "1. Site visit & assessment", text: "Walk-through with measurements, moisture checks, and aerial capture if needed." },
  { title: "2. Design & proposal", text: "Options for materials, timelines, and warranty in a clean, itemized estimate." },
  { title: "3. Build & protect", text: "Protected landscaping, tidy work zones, and proactive updates each day." },
  { title: "4. Final walk-through", text: "Punch list completed, photos delivered, and warranty registered." },
];

export const CTA_PRIMARY = {
  title: "Ready for a fast, professional estimate?",
  description: "Tell us about your project and we’ll schedule a site visit within 24 hours.",
  primary: "Get Free Estimate",
  secondary: `Call ${BUSINESS.phone}`,
};
