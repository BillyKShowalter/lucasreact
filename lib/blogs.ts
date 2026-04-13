export type BlogPostSection = {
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
  sections: BlogPostSection[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "roof-replacement-checklist-terre-haute",
    title: "Roof Replacement Checklist for Terre Haute Homeowners",
    excerpt:
      "A step-by-step guide to choosing materials, protecting landscaping, and scheduling a clean, code-compliant roof replacement in Indiana.",
    // Moody, high-end architectural exterior highlighting the roofline
    coverImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80",
    date: "2026-03-18",
    readMinutes: 7,
    tags: ["Roofing", "Exteriors", "Guides"],
    sections: [
      // ... (Keep your existing sections here)
      {
        heading: "Introduction",
        body: [
          "Replacing a roof is an important investment. In Terre Haute’s climate—cold winters, spring storms, and occasional hail—proper planning matters.",
          "This guide walks you through every step: inspection, material choices, protecting landscaping and structures, proper flashing and ventilation, and closing out the project with documentation and warranty registration so your new roof lasts for decades.",
        ],
      },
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
      {
        heading: "Quick checklist",
        body: [
          "Inspection report with photos",
          "Written scope with materials, brand names, and color choices",
          "Waste removal plan and daily cleanup process",
          "Start & completion dates, and what triggers final payment",
          "Warranty transfer/registration instructions",
        ],
      },
      {
        heading: "Next steps",
        body: [
          "If you'd like, we can convert this into a downloadable homeowner checklist or create a local guide page linking to contractor recommendations and warranty registration help.",
        ],
      },
    ],
  },
  {
    slug: "storm-damage-steps-for-your-roof",
    title: "What to Do After Storm Damage Hits Your Roof",
    excerpt:
      "A calm, five-step process to secure your roof, prevent interior leaks, and work with insurers without losing time or coverage.",
    // Dramatic, moody rain texture to evoke urgency without looking cheap
    coverImage:
      "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=1600&q=80",
    date: "2026-02-27",
    readMinutes: 6,
    tags: ["Roofing", "Storm Damage", "Insurance"],
    sections: [
      // ... (Keep your existing sections here)
      {
        heading: "Introduction",
        body: [
          "Storm damage is stressful. Quick, calm action minimizes interior damage and makes insurance claims smoother.",
          "This article gives you a five-step process: document, secure, claim, match scope, and close out—designed to protect homeowners and avoid common claim pitfalls.",
        ],
      },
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
      {
        heading: "Final advice",
        body: [
          "Keep a digital and physical folder with all claim documents. If you have questions about coverage language, consider a claims advocate before signing off on a scope.",
        ],
      },
      {
        heading: "Need help?",
        body: [
          "Need help documenting or getting an emergency tarp installed? We can prepare a checklist to hand to your adjuster and contractor before the inspection.",
        ],
      },
    ],
  },
  {
    slug: "siding-upgrades-that-boost-value",
    title: "Siding Upgrades That Boost Curb Appeal and Efficiency",
    excerpt:
      "Fiber cement, insulated vinyl, and proper housewrap details that improve energy performance and resale in Indiana neighborhoods.",
    // Crisp, geometric lines of modern siding and architectural trim
    coverImage:
      "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=1600&q=80",
    date: "2026-01-30",
    readMinutes: 6,
    tags: ["Exteriors", "Siding", "Energy"],
    sections: [
       // ... (Keep your existing sections here)
       {
        heading: "Introduction",
        body: [
          "Siding is both style and armor. A thoughtful siding upgrade improves energy performance, reduces maintenance, and increases curb appeal.",
          "This piece covers system choice, moisture control, trim, and coordinating gutters and grading so your investment looks great and performs well.",
        ],
      },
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
      {
        heading: "Project checklist",
        body: [
          "Even reveals and consistent caulking",
          "Properly flashed penetrations",
          "Trim and vent installation verified",
          "Touch-up kit and spare panels provided",
        ],
      },
      {
        heading: "Want a comparison?",
        body: [
          "If you’d like, we can create a side-by-side cost vs. performance comparison (fiber cement vs insulated vinyl) so you can see lifecycle costs and resale impact.",
        ],
      },
    ],
  },
  {
    slug: "deck-building-guide-indiana",
    title: "Deck Building Guide: Materials, Footings, and Lighting",
    excerpt:
      "Design a durable deck for Indiana seasons with the right framing, composite choices, and low-voltage lighting for safety and ambiance.",
    // Warm wood plank textures that contrast beautifully with dark backgrounds
    coverImage:
      "https://images.unsplash.com/photo-1505086588267-31fa0c655b3d?auto=format&fit=crop&w=1600&q=80",
    date: "2025-12-12",
    readMinutes: 5,
    tags: ["Decks", "Outdoor Living", "Guides"],
    sections: [
      // ... (Keep your existing sections here)
      {
        heading: "Introduction",
        body: [
          "A well-designed deck expands living space and improves property enjoyment. In Indiana, frost depth, drainage, and seasonal temperature swings shape footing and material choices.",
          "This guide takes you through structure, decking, fasteners, railings, lighting, drainage, and code/inspection steps.",
        ],
      },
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
      {
        heading: "Quick reference",
        body: [
          "Engineer footings to local frost depth",
          "Use proper post bases and corrosion-resistant fasteners",
          "Provide ventilation and drainage for the substructure",
          "Schedule footing and framing inspections",
        ],
      },
      {
        heading: "Want a worksheet?",
        body: [
          "I can create a printable deck-sizing worksheet (square footage, joist spacing, beam sizes) for permit submission and contractor quotes.",
        ],
      },
    ],
  },
  {
    slug: "kitchen-bath-remodel-roi-indiana",
    title: "Kitchen and Bath Remodel ROI in Indiana Homes",
    excerpt:
      "Smart material selections, layout tweaks, and ventilation upgrades that drive resale value and daily comfort.",
    // Luxury close-up of a high-end kitchen faucet / marble counter
    coverImage:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80",
    date: "2025-11-08",
    readMinutes: 6,
    tags: ["Remodels", "Additions", "ROI"],
    sections: [
      // ... (Keep your existing sections here)
      {
        heading: "Introduction",
        body: [
          "Kitchens and bathrooms deliver the strongest returns on remodeling investment when you focus on layout, durable finishes, and properly sized mechanicals.",
          "This article highlights design moves and materials that increase daily comfort and resale value in Indiana homes.",
        ],
      },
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
      {
        heading: "Owner packet",
        body: [
          "Provide appliance manuals, maintenance tips, and an owner’s packet listing paint colors, tile supplier, and warranty info.",
          "Photograph final installation for listings and for warranty support.",
        ],
      },
      {
        heading: "ROI tools",
        body: [
          "If you want, I can produce a short ROI calculator that estimates resale value bump vs. cost for common kitchen and bath upgrades in Indiana.",
        ],
      },
    ],
  },
];
export function getAllPosts() {
  return BLOG_POSTS;
}

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
