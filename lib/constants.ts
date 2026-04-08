import { LucideIcon, BadgeCheck, ShieldCheck, MapPin, PhoneCall } from "lucide-react";

export const BUSINESS = {
  name: "Lucas Construction",
  tagline: "Terre Haute’s Exterior & Construction Experts",
  phone: "812-264-6743",
  email: "contact@lucasconstruction.com",
  location: "Terre Haute, Indiana",
  siteUrl: "https://lucasconstructionin.com",
  googleMaps:
    "https://www.google.com/maps/place/Terre+Haute,+IN",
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
  { href: "/blog", label: "Blog" },
  { href: "/services/roofing", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

type IconRef = LucideIcon;

export const TRUST_POINTS: { title: string; icon: IconRef; description: string }[] = [
  { title: "5-Star Rated", icon: BadgeCheck, description: "Local reviews for craftsmanship and service." },
  { title: "Licensed & Insured", icon: ShieldCheck, description: "Fully covered crews on every project." },
  { title: "Locally Owned", icon: MapPin, description: "Proudly serving Wabash Valley homeowners." },
  { title: "Free Estimates", icon: PhoneCall, description: "Fast scheduling with clear, written proposals." },
];

export const SERVICES = [
  {
    slug: "roofing",
    title: "Roofing & Exteriors",
    description: "Precision roof replacements, repairs, gutters, and siding built to weather the Midwest.",
    cta: "Book roofing assessment",
    href: "/services/roofing",
    highlight: true,
    image:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "additions",
    title: "Remodels & Additions",
    description: "Kitchens, baths, expansions, and full-home updates with clean job sites and tight timelines.",
    cta: "Plan your remodel",
    href: "/services/additions",
    highlight: false,
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "new-construction",
    title: "New Construction",
    description: "From foundation to finishes, turnkey builds with transparent milestones.",
    cta: "Discuss your build",
    href: "/services/new-construction",
    highlight: false,
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "decks",
    title: "Deck Building",
    description: "Composite and wood decks engineered for Indiana seasons and entertaining.",
    cta: "Design your deck",
    href: "/services/decks",
    highlight: false,
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80",
  },
] as const;

export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1465805139202-a644e217f00e?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=2000&q=80",
];

export const PROJECTS = [
  {
    title: "Impact-resistant roof replacement",
    location: "Terre Haute, IN",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    category: "Roof Replacement",
  },
  {
    title: "Fiber cement siding upgrade",
    location: "Brazil, IN",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80",
    category: "Exteriors",
  },
  {
    title: "Modern kitchen + addition",
    location: "Clinton, IN",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80",
    category: "Remodel",
  },
  {
    title: "Composite deck with lighting",
    location: "Seelyville, IN",
    image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80",
    category: "Decks",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Roof Replacement",
    quote:
      "Lucas Construction finished our roof in a day, kept the yard spotless, and the new gutters look fantastic. Clear communication from start to finish.",
  },
  {
    name: "David & Erin L.",
    role: "Kitchen + Addition",
    quote:
      "They hit every milestone and kept us in the loop with photos. The addition blends seamlessly with the original home.",
  },
  {
    name: "Marcus J.",
    role: "Deck Build",
    quote:
      "The crew was meticulous—hidden fasteners, perfect railing lines, and built-in lighting that makes evenings outside amazing.",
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
