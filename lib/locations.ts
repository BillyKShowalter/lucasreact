export type LocationData = {
  slug: string;
  name: string;
  state: string;
  county: string;
  focus: string;
  title: string;
  description: string;
  heroImage: string;
};

export const LOCATIONS: LocationData[] = [
  {
    slug: "terre-haute",
    name: "Terre Haute",
    state: "IN",
    county: "Vigo County",
    focus: "roofing, siding, and remodeling",
    title: "Terre Haute Roofing, Siding & Remodeling | Lucas Construction",
    description: "Premium roofing, siding, and complete home remodeling services in Terre Haute, IN. We understand Vigo County building codes and local architectural styles.",
    heroImage: "/images/terre-haute-roofing-siding-1024.webp"
  },
  {
    slug: "brazil",
    name: "Brazil",
    state: "IN",
    county: "Clay County",
    focus: "construction and remodeling services",
    title: "Brazil, IN Construction & Remodeling Services | Lucas Construction",
    description: "Expert construction, home additions, and remodeling services in Brazil, Indiana. We build durable, energy-efficient spaces designed for the Midwest climate.",
    heroImage: "/images/lucas-construction-main-hero.webp"
  },
  {
    slug: "clinton",
    name: "Clinton",
    state: "IN",
    county: "Vermillion County",
    focus: "home improvements and renovations",
    title: "Clinton, IN Home Improvements & Renovations | Lucas Construction",
    description: "Professional home improvement services in Clinton, IN. From custom decks to complete kitchen remodels, we enhance your home's value and daily comfort.",
    heroImage: "/images/terre-haute-patio-outdoor-decks-services.webp"
  },
  {
    slug: "west-terre-haute",
    name: "West Terre Haute",
    state: "IN",
    county: "Vigo County",
    focus: "exterior contracting and roofing",
    title: "West Terre Haute Exterior Contractors | Lucas Construction",
    description: "Trusted exterior contractors in West Terre Haute. Specializing in impact-rated roofing, fiber cement siding, and exterior weather-proofing.",
    heroImage: "/images/terre-haute-indiana-roofing-exteriors-service-1024.webp"
  },
  {
    slug: "seelyville",
    name: "Seelyville",
    state: "IN",
    county: "Vigo County",
    focus: "custom building and additions",
    title: "Seelyville, IN Builders & Contractors | Lucas Construction",
    description: "Custom builders and home addition experts serving Seelyville, IN. We deliver seamless room additions and structural remodeling with precise craftsmanship.",
    heroImage: "/images/lucas-construction-kitchen-remodel-hero.webp"
  },
  {
    slug: "paris",
    name: "Paris",
    state: "IL",
    county: "Edgar County",
    focus: "general construction and exterior services",
    title: "Paris, IL Construction & Remodeling Services | Lucas Construction",
    description: "Top-rated construction and remodeling services for Paris, Illinois homeowners. We provide high-quality roofing, siding, and custom interior renovations.",
    heroImage: "/images/contractor-roof-checklist-1024.webp"
  },
  {
    slug: "sullivan",
    name: "Sullivan",
    state: "IN",
    county: "Sullivan County",
    focus: "new construction and hardscaping",
    title: "Sullivan, IN Construction & Hardscapes | Lucas Construction",
    description: "Comprehensive construction and outdoor living solutions in Sullivan, IN. We specialize in custom homes, paver patios, and durable hardscaping.",
    heroImage: "/images/wabash-valley-patio.webp"
  },
  {
    slug: "greencastle",
    name: "Greencastle",
    state: "IN",
    county: "Putnam County",
    focus: "kitchen, bath, and full home remodeling",
    title: "Greencastle, IN Remodeling & Construction | Lucas Construction",
    description: "High-end remodeling services in Greencastle, Indiana. Elevate your property value with our custom kitchen and bath remodels, millwork, and additions.",
    heroImage: "/images/terre-haute-custom-kitchen-overhaul-after-1024.webp"
  }
];

export function getLocationBySlug(slug: string): LocationData | undefined {
  return LOCATIONS.find((loc) => loc.slug === slug);
}
