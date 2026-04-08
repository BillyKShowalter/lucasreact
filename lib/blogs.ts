export type BlogSection = {
  heading: string;
  body: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  date: string;
  readMinutes: number;
  tags: string[];
  sections: BlogSection[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "roof-replacement-checklist-terre-haute",
    title: "Roof Replacement Checklist for Terre Haute Homeowners",
    excerpt:
      "A step-by-step guide to choosing materials, protecting landscaping, and scheduling a clean, code-compliant roof replacement in Indiana.",
    coverImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    date: "2026-03-18",
    readMinutes: 7,
    tags: ["Roofing", "Exteriors", "Guides"],
    sections: [
      {
        heading: "Start with an inspection and measurement",
        body: [
          "A thorough roof inspection finds hidden rot, soft decking, and ventilation gaps that can undermine even premium shingles.",
          "We document slopes, penetrations, flashing points, and attic ventilation to size underlayment, ice/water shield, and proper fasteners.",
        ],
      },
      {
        heading: "Pick materials built for Midwest weather",
        body: [
          "Class 3 or 4 impact-rated shingles stand up to hail and debris. For lower slopes, pair synthetic underlayment with full ice/water at eaves and valleys.",
          "Match gutters and downspouts to expected rainfall—oversized 6\" gutters and 3x4\" downspouts help prevent overflow near foundations.",
        ],
      },
      {
        heading: "Protect your property and clean as you go",
        body: [
          "We tarp landscaping, set plywood protection for decks and AC units, and run magnetic sweeps daily to keep nails out of yards and driveways.",
          "Tear-off debris goes directly into trailers to reduce dust and protect siding and windows.",
        ],
      },
      {
        heading: "Flash, ventilate, and seal correctly",
        body: [
          "Step flashing, drip edge, and chimney counter-flashing must be integrated with underlayment—not added last. Ridge venting sized to intake keeps attics cooler and shingle life longer.",
          "Pipe boots and skylight kits should be manufacturer-matched to avoid early cracking and leaks.",
        ],
      },
      {
        heading: "Close out with documentation and warranty",
        body: [
          "Final walkthrough photos, material receipts, and registered warranties protect your investment and future resale value.",
          "Keep a simple maintenance plan: annual inspections, gutter cleaning, and fastener checks after major storms.",
        ],
      },
    ],
  },
  {
    slug: "storm-damage-steps-for-your-roof",
    title: "What to Do After Storm Damage Hits Your Roof",
    excerpt:
      "A calm, five-step process to secure your roof, prevent interior leaks, and work with insurers without losing time or coverage.",
    coverImage:
      "https://images.unsplash.com/photo-1465805139202-a644e217f00e?auto=format&fit=crop&w=1600&q=80",
    date: "2026-02-27",
    readMinutes: 6,
    tags: ["Roofing", "Storm Damage", "Insurance"],
    sections: [
      {
        heading: "Stay safe and document immediately",
        body: [
          "Avoid climbing the roof. Capture photos of shingles on the ground, dented gutters, and interior water spots. Note the date and storm type.",
          "Cover interior furnishings and place buckets where needed to prevent further damage.",
        ],
      },
      {
        heading: "Arrange emergency dry-in",
        body: [
          "A rapid-response crew can tarp or membrane damaged sections the same day to stop active leaks.",
          "Ask for documented moisture readings and photos; insurers often require them.",
        ],
      },
      {
        heading: "File a focused claim",
        body: [
          "Submit a concise description: date, storm type, visible damage, and any emergency measures taken.",
          "Schedule the adjuster meeting when your contractor can be present to point out hail strikes, creased tabs, and collateral damage.",
        ],
      },
      {
        heading: "Match scope to building codes",
        body: [
          "Indiana code may require ice/water shield, drip edge, and ventilation upgrades when replacing significant roof areas.",
          "If gutters, siding, or windows are affected, one cohesive scope reduces timeline overlap and protects warranties.",
        ],
      },
      {
        heading: "Get everything in writing",
        body: [
          "Collect the adjuster report, contractor proposal, materials list, and warranty terms in a single folder.",
          "Confirm start date, crew lead, daily cleanup plan, and final inspection checklist before work begins.",
        ],
      },
    ],
  },
  {
    slug: "siding-upgrades-that-boost-value",
    title: "Siding Upgrades That Boost Curb Appeal and Efficiency",
    excerpt:
      "Fiber cement, insulated vinyl, and proper housewrap details that improve energy performance and resale in Indiana neighborhoods.",
    coverImage:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
    date: "2026-01-30",
    readMinutes: 6,
    tags: ["Exteriors", "Siding", "Energy"],
    sections: [
      {
        heading: "Choose the right siding system",
        body: [
          "Fiber cement delivers fire resistance and crisp lines; insulated vinyl reduces thermal bridging and dampens noise.",
          "Board-and-batten accents on gables or entries elevate curb appeal without overspending.",
        ],
      },
      {
        heading: "Prep and moisture management",
        body: [
          "Continuous housewrap, flashed penetrations, and vented soffits keep walls dry and breathable.",
          "Starter strips, sill pans, and kick-out flashing prevent water from tracking behind siding and into framing.",
        ],
      },
      {
        heading: "Trim, vents, and color longevity",
        body: [
          "PVC or fiber cement trim resists rot around windows and doors. Pre-finished products maintain color longer in sun and freeze-thaw cycles.",
          "Use color-matched vents, blocks, and fasteners for a premium, uniform look.",
        ],
      },
      {
        heading: "Plan for gutters and grading",
        body: [
          "Coordinate downspout locations with siding seams to avoid staining and splash-back.",
          "Add splash blocks or extensions to move water away from foundations and landscaping beds.",
        ],
      },
      {
        heading: "Quality checklist before sign-off",
        body: [
          "Even reveals, consistent caulk lines, smooth laps, and clean cuts at soffits signal professional installation.",
          "Ask for touch-up kit, spare panels, and maintenance guide for future repairs.",
        ],
      },
    ],
  },
  {
    slug: "deck-building-guide-indiana",
    title: "Deck Building Guide: Materials, Footings, and Lighting",
    excerpt:
      "Design a durable deck for Indiana seasons with the right framing, composite choices, and low-voltage lighting for safety and ambiance.",
    coverImage:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80",
    date: "2025-12-12",
    readMinutes: 5,
    tags: ["Decks", "Outdoor Living", "Guides"],
    sections: [
      {
        heading: "Structure first: footings and framing",
        body: [
          "Engineer footings for soil and frost depth; use proper post bases to keep wood off concrete.",
          "Double-check beam spans and joist spacing when using composite decking—many products require tighter spacing.",
        ],
      },
      {
        heading: "Decking and fasteners",
        body: [
          "Composite boards with hidden fasteners create clean lines and reduce splinters. For wood, use ground-contact-rated lumber and stainless or coated screws.",
          "Picture-frame borders and fascia protect cut ends and elevate the finish.",
        ],
      },
      {
        heading: "Railings and lighting",
        body: [
          "Aluminum railings stay straight and low-maintenance; cable or glass opens sightlines.",
          "Low-voltage step, post-cap, and under-rail lighting improve safety and nighttime curb appeal.",
        ],
      },
      {
        heading: "Drainage and ventilation",
        body: [
          "Keep deck framing ventilated; avoid trapping debris against siding. Add guttering or drainage mats for decks over living space.",
          "Ensure grade slopes away from footings and patios to prevent heaving and water pooling.",
        ],
      },
      {
        heading: "Permits, inspections, and cleanup",
        body: [
          "Pull permits where required and schedule inspections at footing and framing stages.",
          "Expect a clean site: magnet sweeps, trash removal, and a final fastener/rail check before handoff.",
        ],
      },
    ],
  },
  {
    slug: "kitchen-bath-remodel-roi-indiana",
    title: "Kitchen and Bath Remodel ROI in Indiana Homes",
    excerpt:
      "Smart material selections, layout tweaks, and ventilation upgrades that drive resale value and daily comfort.",
    coverImage:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
    date: "2025-11-08",
    readMinutes: 6,
    tags: ["Remodels", "Additions", "ROI"],
    sections: [
      {
        heading: "Plan for flow and storage",
        body: [
          "In kitchens, widen prep zones between sink, cooktop, and fridge; add pull-out trays and tall pantry storage.",
          "In baths, prioritize waterproofing, niche placement, and quiet ventilation to prevent moisture issues.",
        ],
      },
      {
        heading: "Select durable, timeless finishes",
        body: [
          "Quartz counters, full-height splashes, and soft-close hardware hold up to daily use and photograph well for resale.",
          "In baths, choose porcelain tile, solid-surface shower bases, and single-handle valves for ease of maintenance.",
        ],
      },
      {
        heading: "Lighting and ventilation upgrades",
        body: [
          "Layer task, ambient, and accent lighting; dimmers in kitchens and night lights in baths improve usability.",
          "Upgrade bath fans to properly sized, quiet models ducted outdoors to protect finishes and framing.",
        ],
      },
      {
        heading: "Permits, inspections, and schedules",
        body: [
          "Plan electrical, plumbing, and HVAC inspections early. Coordinate cabinet lead times with flooring and countertop schedules.",
          "Daily site protection—ram board, dust walls, and end-of-day sweeps—keeps the rest of the home livable.",
        ],
      },
      {
        heading: "Close with documentation and care guides",
        body: [
          "Provide appliance specs, valve trim details, paint colors, and tile maintenance notes for future owners.",
          "Capture final photos for listing and warranty records; they help validate workmanship and materials.",
        ],
      },
    ],
  },
];

export const getAllPosts = () => BLOG_POSTS;

export const getPostBySlug = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug);
