# LucasReact Final Production Build Sheet

**Project:** Lucas Construction brand platform  
**Market:** Terre Haute, Indiana and the Wabash Valley  
**Primary domain:** `https://hirelucasconstruction.com`  
**Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, Framer Motion, local WebP media, Vercel  
**Purpose:** Production deployment, agency handoff, AI contributor alignment, SEO roadmap, and future scaling reference

> This document is the source of truth for the LucasReact production build. Treat it as an enterprise deployment manual, contractor marketing system specification, and AI development guide.

## Executive Overview

LucasReact is the production marketing platform for Lucas Construction, a Terre Haute, Indiana contractor brand focused on roofing, exteriors, remodels, additions, new construction, decks, patios, and custom cabinets. The site is built as a high-conversion, SEO-driven contractor website with scalable Next.js infrastructure, premium visual presentation, and fast mobile performance.

The business objective is direct: make homeowners trust the company quickly, understand the service fit, see proof of craftsmanship, and contact Lucas Construction through low-friction lead paths. The site should feel like a premium local contractor with disciplined execution, not a generic construction brochure.

| Goal | Production Standard |
| --- | --- |
| Lead generation | Persistent call/contact paths, focused CTAs, service-specific forms, phone-first mobile UX |
| Local SEO | Terre Haute and Wabash Valley keyword coverage, service pages, structured data, sitemap, optimized images |
| Brand trust | Bold charcoal/slate foundation, white text, amber accents, strong project photography, testimonials, trust markers |
| Mobile performance | WebP-first responsive images, lean system fonts, code splitting, restrained animation |
| Developer handoff | Typed content sources, reusable sections, clear server/client boundaries, documented deployment process |

The platform should be treated as scalable digital infrastructure: marketing site today, lead engine and CRM-connected customer workflow tomorrow.

---

## Tech Stack Documentation

| Layer | Current Implementation | Why It Fits |
| --- | --- | --- |
| Framework | Next.js 16 App Router | File-based routing, metadata APIs, route handlers, React Server Components, strong Vercel deployment path |
| Language | TypeScript | Safer service/content contracts, reliable component props, better AI-assisted maintenance |
| UI | React 19 with reusable sections | Componentized marketing system with clear page composition |
| Styling | Tailwind CSS 3.4 custom theme | Fast iteration, responsive utilities, consistent brand tokens |
| Motion | Framer Motion | Premium reveal/transition behavior where client-side animation is justified |
| Components | ShadCN-inspired primitives in `components/ui` | Accessible, composable controls without heavy design-system overhead |
| Forms | React Hook Form, Zod, API route | Validated lead capture with provider flexibility |
| Email/Lead Delivery | Resend primary, Web3Forms fallback | Reliable transactional email path with fallback lead delivery |
| Images | Local `public/images`, Sharp generation script, Next image config | Self-contained production assets, WebP/AVIF support, predictable caching |
| Analytics | Vercel Analytics and web vitals endpoint | Performance and traffic visibility with low implementation cost |
| Tests | Vitest, Testing Library, Playwright | Unit/component coverage plus browser smoke testing |

### Architecture Notes

- Pages live under `app/` and should stay thin: compose reusable sections, import typed content, and define route metadata.
- Shared business/service data belongs in `lib/constants.ts` or Markdown files under `content/services`.
- SEO helpers belong in `lib/seo.ts`, `app/sitemap.ts`, and `app/robots.ts`.
- Client components should be used only when interactivity, browser APIs, form state, or Framer Motion require them.
- Server components should remain the default for static pages, service content, blog routes, legal pages, and SEO-first page shells.

### Environment Configuration

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Optional but recommended | Sends contact form notifications through Resend |
| `RESEND_FROM` | Optional | Verified sender address for Resend |
| `CONTACT_NOTIFICATION_EMAIL` | Optional | Overrides the default business destination email |
| `WEB3FORMS_KEY` | Optional | Fallback lead delivery path |

Keep `.env.local` out of version control. Configure production values in Vercel Project Settings.

---

## Folder Structure Breakdown

```text
app/
  api/contact/route.ts       Lead form route handler
  api/web-vitals/route.ts    Runtime performance collection endpoint
  blog/                      Blog index and dynamic post routes
  services/                  SEO service landing pages
  sitemap.ts                 Search engine sitemap generation
  robots.ts                  Robots directives
  layout.tsx                 Global shell, metadata, analytics, JSON-LD
  page.tsx                   Home page composition

components/
  ui/                        Reusable primitives
  HeroSection.tsx            Homepage hero
  ServiceTemplate.tsx        Service page layout system
  ContactForm.tsx            Contact workflow
  LeadButtons.tsx            Persistent conversion actions
  Testimonials.tsx           Social proof
  Projects.tsx               Project/gallery presentation

content/
  services/*.md              Service copy managed as content

lib/
  constants.ts               Business info, nav, services, trust data
  seo.ts                     Metadata and LocalBusiness schema
  imageSrcsets.ts            Responsive image helpers
  contentServices.ts         Service content loading
  utils.ts                   Shared utility functions

public/
  images/                    Production local WebP image assets
  images/srcsets.json        Generated responsive image manifest

scripts/
  generate-photos.mjs        Generates responsive image variants
  generate-logos.js          Generates logo raster fallbacks
  clean-assets.mjs           Asset hygiene helper
  link-audit.js              Link validation helper

tests/
  *.test.tsx                 Component and utility tests
  *.spec.ts                  Playwright browser smoke tests
```

### Organization Philosophy

- Use feature-level section components for marketing blocks and small `components/ui` primitives for controls.
- Keep business facts centralized so phone, email, service areas, and schema do not drift.
- Keep media local and generated so deployments remain deterministic.
- Avoid one-off page-only styles unless the page has a unique structural reason.
- Name route folders by stable URL slugs: `kitchen-bath-remodels`, `custom-cabinets`, `new-construction`.

---

## Component Architecture

| Component Type | Examples | Rules |
| --- | --- | --- |
| Global shell | `Navbar`, `Footer`, `LeadButtons`, `PageTransition` | Keep consistent across all public routes; optimize for quick contact |
| Hero systems | `HeroSection`, `InnerPageHero` | Use real project imagery, concise value copy, one primary CTA |
| Service layouts | `ServiceTemplate`, `Services`, content Markdown | Pull from typed service entries; preserve keyword relevance |
| Trust systems | `TrustBar`, `Testimonials`, `PerformanceMetrics` | Support credibility without visual clutter |
| Conversion systems | `CTA`, `ContactForm`, `LeadCaptureForm` | Validate input, show clear states, minimize required fields |
| Project media | `Projects`, `Showcase`, `BeforeAfterSlider` | Prioritize proof, captions, alt text, and fast image loading |
| UI primitives | `button`, `input`, `textarea`, `sheet`, `Reveal` | Keep accessible and reusable; avoid per-page forks |

### Responsiveness

- Design mobile-first. Every section must read cleanly at 360px width before desktop enhancement.
- Use Tailwind breakpoints to move from single-column mobile layouts to two- or three-column desktop layouts.
- Sticky and floating conversion UI must never cover form fields or legal/footer content.

### Accessibility

- Use semantic HTML: one `h1` per page, ordered headings, real buttons/links.
- Keep focus states visible on dark surfaces.
- Use descriptive alt text for project photos and empty alt text only for purely decorative assets.
- Do not rely on animation, color, or hover-only states to convey critical information.

---

## Design System

LucasReact should read as premium construction: dark, substantial, clean, and conversion-focused. The visual language is charcoal and slate with white typography, amber/orange accents, precise spacing, subtle gradients, and strong jobsite photography.

### Palette

| Token | Value | Usage |
| --- | --- | --- |
| `background` | `#000000` | Page foundation, hero depth |
| `surface` | `#111111` | Panels, dark sections, nav surfaces |
| `border` | `#27272A` | Hairline dividers, card borders |
| `foreground` | `#F3F4F6` | Primary text on dark backgrounds |
| `muted` | `#9CA3AF` | Secondary copy and metadata |
| `electric` | `#F59E0B` | Primary CTA, active states, section accents |
| `electricDark` | `#D97706` | CTA gradients and pressed states |
| `electricHover` | `#FBBF24` | Hover highlight |
| `crimson` | `#DC2626` | Rare alert/emphasis only |

### Typography

- Use strong heading hierarchy with the configured heading/display family.
- Body copy should stay clear and readable, especially on mobile.
- Avoid oversized type inside cards, nav menus, forms, or compact panels.
- Keep letter spacing neutral and avoid viewport-scaled font sizes.

### Spacing And Rhythm

| Area | Guidance |
| --- | --- |
| Mobile sections | Use compact vertical spacing, clear CTAs above the fold, no dense text walls |
| Desktop sections | Use wider breathing room and balanced image/copy grids |
| Cards | Use 8px to 16px radius depending on existing component style; avoid nested cards |
| Dividers | Use subtle amber/orange rules, borders, or gradient accents |
| CTAs | Amber/orange for primary actions, neutral outline for secondary actions |

### Motion

- Use motion to clarify hierarchy: fade, lift, reveal, page transition.
- Keep animation durations roughly 180ms to 800ms depending on context.
- Avoid animating layout-heavy properties during scroll.
- Respect users who prefer reduced motion.
- Use Framer Motion only in client components where it adds visible polish.

### Brand Placement

- Logo belongs in the sticky header and footer, with adequate clear space.
- Favicon should use a simplified mark with high contrast against browser chrome.
- Header should remain sticky, compact, and contact-oriented.
- Primary CTAs should be amber/orange and repeated at natural decision points.

---

## SEO And Local Search Strategy

LucasReact should rank by proving local relevance, service specificity, topical depth, and trust. Contractor search is usually high-intent and local: users search for a service plus a city, compare proof, and contact quickly.

### Local SEO Structure

| Page Type | Target |
| --- | --- |
| Homepage | Lucas Construction, Terre Haute contractor, broad brand/service authority |
| Service pages | `roofing Terre Haute`, `deck builder Terre Haute`, `home additions Terre Haute`, etc. |
| Blog posts | Educational support for homeowner questions and long-tail keywords |
| Project pages/galleries | Proof of completed work, photo relevance, neighborhood/service signals |
| Contact page | NAP consistency, service area trust, conversion |

### Keyword Targets

- Terre Haute roofing contractor
- Terre Haute roof replacement
- Terre Haute home remodeling
- Terre Haute kitchen remodel
- Terre Haute bathroom remodel
- Terre Haute deck builder
- Terre Haute home additions
- Wabash Valley construction company
- Custom cabinets Terre Haute
- Patios and outdoor living Terre Haute

### Metadata Standards

- Every indexable route needs a unique title and meta description.
- Put the primary service and city in service page titles.
- Keep descriptions benefit-led and under typical search snippet limits.
- Use Open Graph images from local project photos.
- Keep canonical URLs aligned to `BUSINESS.siteUrl`.

### Schema Markup

Current baseline: `LocalBusiness` JSON-LD in `app/layout.tsx` through `lib/seo.ts`.

Recommended additions:

- `Service` schema for each service landing page.
- `FAQPage` schema for service FAQs.
- `BlogPosting` schema for blog posts.
- `ImageObject` fields for high-value project galleries.
- `BreadcrumbList` schema for service and blog routes.

### Internal Linking

- Homepage should link to all core service pages.
- Each service page should link to related services and contact.
- Blog posts should link to the most relevant service page.
- Project galleries should link back to service pages.
- Footer should reinforce service areas and contact information.

### Google Business Profile

- Keep business name, address, phone, website, and service areas consistent with `lib/constants.ts`.
- Upload recent project photos monthly.
- Add services matching site page titles.
- Request reviews using service-specific language.
- Publish short project updates that link back to relevant pages.

### Image Alt Text

Good alt text:

```text
Lucas Construction standing seam roof installation in Terre Haute Indiana
```

Avoid:

```text
image
roof
best contractor cheap roofing
```

---

## Image And Media Best Practices

The site depends on authentic project media. Staff should treat photos as production assets, not casual snapshots.

### Photo Guidelines

| Situation | Recommendation |
| --- | --- |
| Camera | Use modern iPhone/Android at highest standard photo resolution; avoid excessive digital zoom |
| Orientation | Landscape for heroes/galleries; portrait for social stories and team/profile moments |
| Lighting | Shoot exterior work during golden hour or bright overcast; avoid harsh noon shadows |
| Framing | Keep vertical lines straight; include enough context to understand the project |
| Cleanliness | Remove debris, tools, trash, and distracting vehicles before final photos |
| Before/after | Match angle, height, focal length, and framing whenever possible |
| Drone | Use for roofs, additions, large exteriors, patios, and site transformations |

### Contractor Photo Best Practices

Homeowners respond to proof and care. Capture:

- Clean jobsite protection.
- Straight lines, finished edges, and detail shots.
- Before photos that make the problem obvious.
- Progress photos that prove process discipline.
- Final reveals with clean surfaces, warm lighting, and no clutter.
- Crew professionalism without unsafe or staged behavior.

### Image Upload Standards

| Asset Type | Recommended Size | Notes |
| --- | --- | --- |
| Hero images | 1600x900 source minimum | Export WebP variants at 320, 640, 1024, and full width |
| Service thumbnails | 640x480 or 800x600 | Keep subject centered for crop flexibility |
| Gallery images | 1200-1600px wide | Compress aggressively without visible artifacting |
| Open Graph images | 1200x630 | Use branded project photos |
| Logo raster fallbacks | 320, 640, 1024 | Generated from vector source |

File naming:

```text
terre-haute-roof-replacement-after-1024.webp
wabash-valley-custom-deck-before-640.webp
lucas-construction-kitchen-remodel-hero.webp
```

Rules:

- Use lowercase.
- Use hyphens.
- Include city/service/context.
- Avoid spaces, camera filenames, and vague names like `IMG_4021.webp`.
- Commit generated responsive variants and `public/images/srcsets.json`.

### Compression And Conversion

- Prefer WebP for production.
- Allow AVIF through Next.js image optimization where beneficial.
- Keep large hero files visually sharp but under control.
- Use `scripts/generate-photos.mjs` before production builds.
- Keep originals in a separate cloud archive, not necessarily in the repo.

### Content Capture SOP

1. Before photos: capture wide exterior/interior context, problem details, and any hidden damage.
2. Progress photos: capture protection, demo, framing, rough-ins, waterproofing, installation, and cleanup.
3. Final photos: clean the area, remove tools, stage lightly, shoot wide and detail angles.
4. Team photos: capture branded shirts, clean work areas, safe posture, and friendly but professional expressions.
5. Branding shots: trucks, signage, materials, equipment, and hands-on craftsmanship.
6. Social clips: shoot vertical 10-30 second clips of transformations, walkthroughs, and details.
7. Organization: upload by year, project, service, and phase.

Suggested cloud structure:

```text
Lucas Construction Media/
  2026/
    roofing/
      terre-haute-dallas-drive-roof/
        01-before/
        02-progress/
        03-final/
        04-social/
        originals/
        web-ready/
```

Recommended tools:

- Lightroom Mobile or Apple Photos for basic exposure/crop correction.
- TinyPNG, Squoosh, ImageOptim, or Sharp for compression.
- Topaz Photo AI or Adobe Super Resolution only when a valuable image is slightly soft.
- Google Drive, Dropbox, or OneDrive for staff media intake.

---

## Performance Optimization

Target: 90+ Lighthouse scores with fast mobile loading and smooth perceived performance.

| Area | Standard |
| --- | --- |
| Images | Local WebP, generated srcsets, correct `sizes`, lazy load non-hero images |
| Hero media | Prioritize one strong hero image; avoid competing above-the-fold media |
| Code splitting | Keep route-level code isolated through App Router |
| Fonts | Prefer system/local fonts; avoid remote font blocking |
| Animation | Use transform/opacity; avoid scroll-heavy layout animation |
| Caching | Long immutable cache headers for static assets |
| Forms | Keep API route uncached and validated |
| Bundle | Avoid large UI libraries unless they replace meaningful custom complexity |

Production checks:

```bash
npm run lint
npm test
npm run build
npm run speed-insights
```

Monitor:

- Largest Contentful Paint under 2.5s.
- Cumulative Layout Shift below 0.1.
- Interaction to Next Paint under 200ms.
- Mobile image transfer size.
- JavaScript bundle growth on animated/client-heavy pages.

---

## Deployment Documentation

### Vercel Production Checklist

| Step | Owner | Status |
| --- | --- | --- |
| Run `npm install` | Developer | Required |
| Run `npm run lint` | Developer | Required |
| Run `npm test` | Developer | Required |
| Run `npm run build` | Developer | Required |
| Confirm generated images are committed | Developer | Required |
| Connect GitHub repo to Vercel | Admin | Required |
| Add environment variables | Admin | Required for form delivery |
| Add custom domain | Admin | Required |
| Verify DNS and SSL | Admin | Required |
| Submit sitemap to Google Search Console | SEO/Admin | Recommended |
| Test contact form on production | Developer/Admin | Required |
| Review mobile Lighthouse report | Developer | Required |

### DNS And SSL

- Add the production domain in Vercel.
- Configure `www` as a CNAME to the Vercel target.
- Keep Cloudflare in DNS-only mode during initial verification if SSL issuance has issues.
- Redirect apex/root domain to the preferred canonical domain.
- Confirm `https://hirelucasconstruction.com` and `https://www.hirelucasconstruction.com` behave consistently.

### CI/CD

Recommended Git flow:

- `main`: production branch.
- feature branches: short-lived implementation branches.
- Vercel previews: review UI, forms, SEO metadata, and mobile behavior before merge.
- production deploy: merge to `main` after tests/build pass.

### Rollback Strategy

- Use Vercel deployment history to promote the last known-good deployment.
- Keep environment variables stable across rollbacks.
- If form delivery breaks, verify provider credentials first, then inspect `app/api/contact/route.ts` logs.

### Common Deployment Mistakes

- Missing `RESEND_API_KEY` or unverified `RESEND_FROM`.
- DNS proxied too early during SSL verification.
- Generated image files not committed.
- Metadata pointing to a mismatched domain.
- Contact form tested only locally, not in production.
- Large uncompressed photos added directly to `public/images`.

---

## Content Management Guide

### Updating Business Information

Edit `lib/constants.ts`:

- phone number
- email
- address
- service areas
- trust points
- navigation links

After changes, run:

```bash
npm run lint
npm test
npm run build
```

### Updating Services

Service data lives primarily in `lib/constants.ts` and supporting Markdown lives in `content/services/*.md`.

When adding or changing a service:

1. Add or update the service entry.
2. Confirm slug, title, image, thumbnail, CTA, and description.
3. Add or update the route under `app/services/[slug]/page.tsx`.
4. Add internal links from the services index and related sections.
5. Add page metadata and schema where appropriate.

### Updating Images

1. Put source-ready images in the media archive.
2. Create web-ready WebP files with descriptive names.
3. Add them to `public/images`.
4. Run the photo generation script.
5. Commit generated variants and `srcsets.json`.
6. Check hero crops on mobile and desktop.

### Updating Testimonials

Keep testimonials specific:

- service performed
- city or area
- outcome
- trust signal

Avoid vague quotes that do not mention craftsmanship, communication, cleanliness, or results.

### Updating Blog Posts

Blog content should support local service pages. Good topics:

- "How to tell when your Terre Haute roof needs replacement"
- "Composite vs wood decks for Indiana weather"
- "What to expect during a kitchen remodel"
- "Storm damage checklist for Wabash Valley homeowners"

Each post should include:

- one clear homeowner question
- local relevance
- internal link to a service page
- optimized title and description
- original project photo when possible

---

## Copilot Instructions

Use this section as the project-specific instruction set for GitHub Copilot, Codex, and future AI agents.

### Project Role

You are working on a premium contractor lead-generation platform for Lucas Construction in Terre Haute, Indiana. Preserve the brand: charcoal/slate base, white typography, amber/orange accents, authentic project media, fast mobile UX, and SEO-first page structure.

### Coding Standards

- Use TypeScript for all application code.
- Prefer server components unless interactivity, browser APIs, forms, or Framer Motion require a client component.
- Keep page files thin and compose reusable components.
- Keep business constants, services, service areas, and contact details centralized.
- Use named exports for reusable components.
- Keep props typed with explicit interfaces or type aliases.
- Avoid broad `any`.
- Avoid inline styles except for dynamic values that cannot be expressed cleanly with Tailwind.

### Component Rules

- Reuse existing section systems before creating new ones.
- Keep `components/ui` primitive and generic.
- Keep marketing sections in `components/` with clear names.
- Do not duplicate CTA, form, card, or reveal behavior.
- Use lucide-react icons when iconography is needed.
- Preserve sticky header, footer, and persistent lead actions.

### Tailwind Rules

- Use theme tokens from `tailwind.config.js`.
- Prefer `bg-background`, `bg-surface`, `text-foreground`, `text-muted`, `text-electric`, and `border-border`.
- Use amber/orange only for meaningful emphasis and conversion actions.
- Avoid one-off arbitrary colors unless extending the design system.
- Keep responsive classes mobile-first.

### SEO Rules

- Every public page needs unique metadata.
- Use semantic headings and one `h1` per page.
- Preserve LocalBusiness JSON-LD and extend schema thoughtfully.
- Use internal links between related services, blogs, projects, and contact.
- Write alt text that describes service, location, and visual proof without keyword stuffing.
- Keep `app/sitemap.ts` and `app/robots.ts` aligned with public routes.

### Performance Rules

- Use optimized local images and responsive variants.
- Lazy-load non-critical media.
- Do not introduce heavy client libraries without a strong reason.
- Keep animation limited to transform and opacity where possible.
- Maintain passing `npm run lint`, `npm test`, and `npm run build`.

### Accessibility Rules

- Use semantic HTML and native controls.
- Preserve keyboard navigation and visible focus states.
- Ensure color contrast works on dark surfaces.
- Make forms label-driven and validation messages clear.
- Do not hide critical information behind hover-only interactions.

### Server/Client Boundaries

- Server components: static content, SEO pages, service pages, blog pages, layout shells.
- Client components: forms, modals/sheets, animated reveal components, before/after sliders, browser-only analytics hooks.
- Add `"use client"` only at the component level that needs it.

---

## AI Workflow Recommendations

When asking AI to work on this repository:

1. Provide the target route or component.
2. State whether the work is design, SEO, performance, content, or deployment.
3. Ask the agent to inspect existing patterns before editing.
4. Require lint/test/build verification for code changes.
5. Require mobile and desktop review for visual changes.
6. Require metadata/schema review for new public pages.

Good AI task format:

```text
Update the roofing service page to improve local SEO and conversion.
Keep the existing design system, use current service data patterns, add internal links,
and verify with lint, tests, and build.
```

---

## Future Scaling Roadmap

| Phase | Feature | Business Value |
| --- | --- | --- |
| 1 | CRM integration | Push leads directly into HubSpot, Jobber, ServiceTitan, or a lightweight CRM |
| 1 | Review automation | Trigger review requests after completed projects |
| 1 | Enhanced project galleries | More proof, more local keyword relevance |
| 2 | Quote automation | Pre-qualify leads by service, budget, timeline, and location |
| 2 | Online scheduling | Let homeowners book assessments from the site |
| 2 | Financing integration | Improve close rate for larger remodels and roofs |
| 3 | Customer portal | Project updates, documents, photos, and payment links |
| 3 | AI chatbot | Answer service questions and route qualified leads |
| 3 | Analytics dashboard | Track service page conversion, source attribution, and call clicks |
| 4 | Multi-location SEO | Expand to additional Indiana and Illinois service areas |
| 4 | Programmatic location pages | City-specific pages with unique proof and content |
| 4 | AI-assisted blog pipeline | Draft homeowner education content from real project notes |

### Scaling Principles

- Do not scale content faster than proof. Add pages when photos, services, and real local context exist.
- Keep lead quality higher than lead volume.
- Treat each new integration as a reliability surface: log errors, monitor delivery, and document ownership.
- Keep the premium contractor brand consistent as new services and locations are added.

---

## Production Owner Checklist

- The site builds successfully.
- Contact form delivery is verified in production.
- DNS and SSL are stable.
- Sitemap is submitted.
- Google Business Profile matches site NAP details.
- Project images are authentic, optimized, and named correctly.
- Lighthouse mobile score is reviewed after every major media/design update.
- README and this build sheet are updated when architecture changes.

---

## Final Build Sheet Expansion

This expansion converts the production notes above into a complete operating manual for the Lucas Construction website. Use it when onboarding a developer, agency, content editor, SEO specialist, or AI coding agent.

### Product Positioning

LucasReact is not just a brochure site. It is a local-market conversion system designed to turn search intent, referral traffic, and project-photo credibility into scheduled conversations.

| Product Attribute | Definition |
| --- | --- |
| Brand category | Premium residential contractor platform |
| Conversion model | Phone-first, form-supported, service-specific lead capture |
| Geographic strategy | Terre Haute anchor with Wabash Valley service-area expansion |
| Content strategy | Service pages, proof galleries, project photos, homeowner education |
| Technical posture | Static-first Next.js with targeted API routes and client-side interactivity only where needed |
| Growth path | CRM, scheduling, quote automation, review automation, customer portal |

### Business Goals

| Goal | Implementation Standard |
| --- | --- |
| Build trust within 5 seconds | Strong hero, local positioning, credible service claims, authentic media |
| Increase qualified leads | Clear service CTAs, sticky phone/contact actions, low-friction forms |
| Improve local SEO | Service pages, city relevance, schema, optimized images, Google Business Profile consistency |
| Reduce staff friction | Centralized content constants, reusable page templates, documented media SOP |
| Prepare for scale | Clean component boundaries, typed content, deployment automation, integration-ready API route |

### Target Audience

The primary user is a homeowner in Terre Haute or the surrounding Wabash Valley who needs roofing, exterior work, remodeling, additions, decks, patios, new construction, or custom cabinetry. They likely care about trust, cleanliness, schedule reliability, local reputation, insurance, proof of past work, and ease of contact.

Secondary users include referral partners, insurance-adjacent contacts, lenders, real estate professionals, local business reviewers, and future staff who need to understand the company quickly.

### Lead Generation Strategy

Every public page should answer three questions quickly:

1. Does Lucas Construction do the work I need?
2. Can I trust them in my local area?
3. What is the easiest next step?

Implementation standards:

- Keep phone and contact actions visible in global navigation and mobile lead UI.
- Use service-specific CTAs rather than generic "Learn More" copy.
- Place CTA blocks after proof sections, process sections, and service explanations.
- Keep forms short: name, phone, email optional when appropriate, service, message.
- Use project photos and before/after proof before asking for a high-commitment action.

---

## Production Architecture Documentation

### Routing Model

| Route Area | Purpose | Notes |
| --- | --- | --- |
| `app/page.tsx` | Homepage | Brand overview, service discovery, proof, lead capture |
| `app/services/page.tsx` | Services index | Service catalog and internal SEO hub |
| `app/services/*/page.tsx` | Service landing pages | Local keyword pages with conversion CTAs |
| `app/projects/page.tsx` | Gallery/proof | Visual trust and before/after proof |
| `app/blog/page.tsx` | Content hub | Homeowner education and long-tail SEO |
| `app/blog/[slug]/page.tsx` | Article route | Blog detail pages |
| `app/contact/page.tsx` | Conversion route | Primary form and contact details |
| `app/api/contact/route.ts` | Lead endpoint | Validates and sends form submissions |
| `app/api/web-vitals/route.ts` | Performance endpoint | Runtime web vitals collection |
| `app/sitemap.ts` | Sitemap | Search discovery |
| `app/robots.ts` | Robots | Crawl directives |

### Server And Client Component Policy

| Use Server Components For | Use Client Components For |
| --- | --- |
| Page shells and route content | Forms with live state |
| Metadata-driven pages | Framer Motion animations |
| Static service copy | Navigation sheets/dialogs |
| Blog rendering | Before/after sliders |
| Structured data | Browser-only analytics hooks |
| SEO and sitemap logic | Interactive galleries/lightboxes |

Rule: add `"use client"` only at the smallest component boundary that needs it. A page should not become a client component just because one child section animates.

### State Management

The current application does not require global client state. Use local React state for UI toggles, form state through `react-hook-form`, and server-side constants/content for business data. Do not introduce Redux, Zustand, or a similar global store unless the product adds authenticated dashboards, customer portals, scheduling workflows, or multi-step quote automation.

### Data And Content Sources

| Source | Data Type | Owner |
| --- | --- | --- |
| `lib/constants.ts` | Business data, service metadata, navigation, trust points | Developer or technical content editor |
| `content/services/*.md` | Long-form service content | Content editor with developer review |
| `lib/blogs.ts` | Blog helper logic | Developer |
| `public/images` | Production media | Developer or trained staff |
| `public/images/srcsets.json` | Generated responsive image manifest | Build script, do not edit manually |
| `lib/seo.ts` | Metadata defaults and LocalBusiness schema | Developer/SEO owner |

### TypeScript Standards

- Prefer explicit exported types for shared data models.
- Keep component props typed with `type` or `interface`.
- Avoid `any`; use discriminated unions or narrow object types when needed.
- Keep route handlers validated with Zod or another structured validation layer.
- Treat `lib/constants.ts` changes as high-impact because they affect UI, schema, and SEO.

---

## Complete Folder Structure Reference

```text
lucasreact/
  app/
    api/
      contact/route.ts        Lead intake endpoint
      web-vitals/route.ts     Performance reporting endpoint
    blog/
      page.tsx                Blog index
      [slug]/page.tsx         Blog detail route
    contact/page.tsx          Primary lead page
    projects/page.tsx         Proof and gallery page
    services/
      page.tsx                Services index
      additions/page.tsx
      custom-cabinets/page.tsx
      decks/page.tsx
      kitchen-bath-remodels/page.tsx
      new-construction/page.tsx
      patios/page.tsx
      roofing/page.tsx
    layout.tsx                Root shell, metadata, analytics, schema
    page.tsx                  Homepage
    sitemap.ts                Sitemap generation
    robots.ts                 Robots policy
    globals.css               Tailwind layers and global CSS
  components/
    ui/                       Button/input/sheet/reveal primitives
    HeroSection.tsx           Homepage hero
    InnerPageHero.tsx         Interior hero system
    ServiceTemplate.tsx       Service page template
    Services.tsx              Service grid/section
    ContactForm.tsx           Main contact form
    LeadCaptureForm.tsx       Lead capture variant
    LeadButtons.tsx           Persistent conversion actions
    Projects.tsx              Project gallery/proof
    BeforeAfterSlider.tsx     Interactive proof component
    Testimonials.tsx          Social proof
    TrustBar.tsx              Trust indicators
    CTA.tsx                   Reusable conversion block
    Navbar.tsx                Sticky navigation
    Footer.tsx                Footer, NAP, legal links
  content/
    services/*.md             Service content files
  lib/
    constants.ts              Business and service source of truth
    seo.ts                    Metadata and JSON-LD helpers
    imageSrcsets.ts           Responsive media manifest helper
    contentServices.ts        Service content loader
    blogs.ts                  Blog helpers
    utils.ts                  Shared utilities
  public/
    images/                   Local production images and generated variants
  scripts/
    generate-photos.mjs       Responsive WebP generation
    generate-logos.js         Logo raster fallback generation
    clean-assets.mjs          Asset cleanup
    link-audit.js             Link validation
  tests/
    *.test.tsx                Vitest component/unit tests
    *.spec.ts                 Playwright browser smoke tests
  .github/
    copilot-instructions.md   AI contributor rules
    workflows/*.yml           Deployment/agent workflows
```

### Naming Conventions

| Asset | Convention | Example |
| --- | --- | --- |
| Routes | lowercase kebab-case | `kitchen-bath-remodels` |
| Components | PascalCase | `ServiceTemplate.tsx` |
| Utilities | camelCase exports | `getSrcsetsFor` |
| Images | lowercase service/location/context | `terre-haute-roof-replacement-after.webp` |
| Tests | component or feature name | `ContactForm.test.tsx` |
| Markdown content | slug-matched kebab-case | `custom-cabinets.md` |

---

## Component Structure Overview

### Reusable Section Strategy

The site should be assembled from large, purposeful marketing sections rather than page-specific copy/paste blocks. When a new page needs a hero, CTA, testimonial strip, service grid, or project proof area, reuse the closest existing section before introducing a new pattern.

| Pattern | Preferred Components | Notes |
| --- | --- | --- |
| Hero | `HeroSection`, `InnerPageHero` | Real image, one clear `h1`, one primary CTA |
| Services | `Services`, `ServiceTemplate` | Pull from structured service data |
| CTAs | `CTA`, `LeadButtons` | Amber primary action, secondary neutral option |
| Forms | `ContactForm`, `LeadCaptureForm` | Zod validation, accessible labels |
| Trust | `TrustBar`, `Testimonials`, `PerformanceMetrics` | Specific credibility, no vague claims |
| Media | `Projects`, `Showcase`, `BeforeAfterSlider` | Optimized photos and descriptive alt text |
| Navigation | `Navbar`, `Footer`, `components/ui/sheet` | Sticky, mobile-first, keyboard accessible |

### Accessibility Requirements By Component

| Component Area | Requirement |
| --- | --- |
| Navigation | Keyboard reachable, clear focus states, real links |
| Mobile menu | Dialog/sheet semantics, focus management |
| Forms | Label every input, explain errors, support keyboard submission |
| CTAs | Use links for navigation and buttons for actions |
| Image sliders | Provide keyboard support or accessible fallback content |
| Icons | Decorative icons use hidden labels; meaningful icons need accessible text |
| Motion | Avoid motion-only meaning and respect reduced-motion preferences |

### Maintainability Rules

- A component should have one obvious job.
- Do not fork components only to change copy or spacing.
- Keep service-specific content in data/content files, not hardcoded section duplicates.
- Keep shared styling in Tailwind classes and theme tokens.
- Do not create UI primitives that duplicate existing `components/ui` behavior.

---

## Premium Design System Specification

### Visual Direction

Lucas Construction should feel:

- substantial without being heavy
- premium without being decorative
- local without being small
- bold without sacrificing readability
- technical enough to build trust, but human enough to convert homeowners

### Color System

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| Foundation | `background` | `#000000` | Main page base and high-depth sections |
| Elevated surface | `surface` | `#111111` | Cards, panels, nav, footer |
| Border | `border` | `#27272A` | Dividers, cards, form controls |
| Primary text | `foreground` | `#F3F4F6` | Body and headings on dark backgrounds |
| Secondary text | `muted` | `#9CA3AF` | Captions, metadata, helper text |
| Conversion amber | `electric` | `#F59E0B` | Primary CTA, badges, key dividers |
| Amber depth | `electricDark` | `#D97706` | Gradients, hover/pressed depth |
| Amber highlight | `electricHover` | `#FBBF24` | Hover highlight and focus warmth |
| Alert | `crimson` | `#DC2626` | Rare validation/destructive emphasis |

### CTA Rules

| CTA Type | Visual Treatment | Use |
| --- | --- | --- |
| Primary | Amber/orange filled button | Contact, call, schedule, quote |
| Secondary | Transparent or slate outline | View projects, explore services |
| Tertiary | Text link with amber underline/accent | Inline content links |
| Phone action | High-contrast, direct, mobile-friendly | Mobile sticky and nav |

Do not overuse amber. It should signal action, progress, or important proof rather than becoming a page-wide decoration.

### Spacing System

| Context | Standard |
| --- | --- |
| Mobile section padding | Tight but readable; avoid tall empty intro sections |
| Desktop section padding | More generous vertical spacing with constrained content width |
| Cards | Consistent internal padding, no nested cards |
| Forms | Clear field spacing and readable labels |
| Image grids | Stable aspect ratios to prevent layout shift |
| Footer | Dense, useful, and scannable |

### Animation Philosophy

Animations should make the website feel polished, not busy.

| Motion Type | Use | Performance Note |
| --- | --- | --- |
| Fade-up reveal | Section entrance | Animate opacity/transform |
| Page transition | Route polish | Keep short and non-blocking |
| Hover lift | Cards/buttons | Use transform, not layout changes |
| Slider interaction | Before/after proof | Keep pointer handling smooth |
| Mobile sheet | Navigation | Use accessible dialog primitives |

Avoid scroll hijacking, parallax that affects readability, and animation that delays lead actions.

---

## SEO And Local Search Strategy Deep Dive

### How Contractor Websites Rank

Contractor SEO is driven by relevance, proximity, authority, proof, and conversion quality. Google needs to understand what services Lucas Construction performs, where the company works, whether the business is legitimate, and whether users engage with the result.

| Ranking Signal | Site Implementation |
| --- | --- |
| Service relevance | Dedicated service pages with clear headings and copy |
| Local relevance | Terre Haute and Wabash Valley language, NAP consistency, service-area mentions |
| Trust | Reviews, project proof, licensing/insurance claims, Google Business Profile consistency |
| Content depth | Blog posts answering homeowner questions |
| Technical quality | Fast Core Web Vitals, crawlable metadata, schema, sitemap |
| Image relevance | Descriptive filenames, alt text, authentic local project media |

### Service Page Template Standard

Every service page should include:

- one keyword-aligned `h1`
- short lead paragraph that names the service and local market
- primary CTA above the fold
- service scope section
- process section
- materials or quality standards section
- project proof or gallery
- FAQs where appropriate
- local internal links
- final CTA
- unique metadata and Open Graph image

### Metadata Formula

| Field | Formula |
| --- | --- |
| Title | `[Service] in Terre Haute, IN` |
| Description | `Benefit + service + location + trust proof + call/contact prompt` |
| OG image | Local project image matching service intent |
| Canonical | `BUSINESS.siteUrl` + route path |

Example:

```ts
export const metadata: Metadata = {
  title: "Roofing & Exteriors in Terre Haute, IN | Lucas Construction",
  description:
    "Roof replacement, repairs, gutters, and exterior work for Terre Haute homeowners. Request a local Lucas Construction roofing assessment.",
};
```

### Location Page Roadmap

Only create location pages when each page has unique local proof, copy, and imagery. Thin city pages can hurt trust and search quality.

Priority city/service combinations:

| Priority | Page Idea | Required Proof |
| --- | --- | --- |
| 1 | Terre Haute roofing | Roofing photos, reviews, local copy |
| 1 | Terre Haute remodeling | Remodel/addition photos |
| 2 | West Terre Haute contractor | Local project or testimonial |
| 2 | Brazil IN roofing/remodeling | City-specific proof |
| 3 | Wabash Valley deck builder | Outdoor living gallery |
| 3 | Paris IL contractor | Cross-state service clarity |

### Blog Strategy

Blog content should support service pages and answer real homeowner objections.

| Topic Cluster | Example Posts | Internal Link Target |
| --- | --- | --- |
| Roofing | Storm damage checklist, roof replacement signs, gutter issues | `/services/roofing` |
| Remodeling | Kitchen remodel timeline, bathroom ventilation, remodel budgeting | `/services/kitchen-bath-remodels` |
| Additions | Addition planning, permits, cost drivers | `/services/additions` |
| Decks/patios | Composite vs wood, patio drainage, outdoor lighting | `/services/decks`, `/services/patios` |
| Cabinets | Custom vs semi-custom cabinets, storage planning | `/services/custom-cabinets` |

### Google Business Profile Optimization

Monthly tasks:

- Upload 5-10 recent project photos.
- Add service-specific captions.
- Publish one project update or homeowner tip.
- Request reviews from completed clients.
- Reply to every review with service and location context where natural.
- Verify NAP consistency against `lib/constants.ts`.

Review request prompt:

```text
Thanks for trusting Lucas Construction with your project. A short Google review mentioning the work we completed and your experience with communication, cleanliness, or craftsmanship helps other Terre Haute homeowners choose confidently.
```

---

## Image And Media Operating Manual

### Photo Capture Standards

| Requirement | Standard |
| --- | --- |
| Resolution | Use highest standard phone camera resolution; avoid screenshots and social downloads |
| Format | Capture original JPG/HEIC, export production WebP |
| Orientation | Landscape for website heroes and galleries; portrait for social clips |
| Lens | Use 1x where possible; avoid wide-angle distortion for interiors |
| Stability | Hold level, clean lens, use grid lines |
| Lighting | Bright overcast or golden hour for exteriors; balanced interior light |
| Framing | Show context plus craftsmanship detail |
| Safety | Never stage unsafe ladder, roof, or equipment shots |

### Before/After Technique

Before/after photos should be useful, not just dramatic.

1. Stand in the same location for both shots.
2. Use the same orientation and zoom level.
3. Keep horizon and vertical lines straight.
4. Include fixed reference points like windows, door frames, roof lines, trees, or counters.
5. Take wide context plus detail photos.
6. Label files by phase immediately after upload.

### Project Photo Shot List

| Phase | Required Photos |
| --- | --- |
| Before | Street/exterior context, problem area, close-up damage, homeowner concern |
| Prep | Protection, materials, staging, equipment, dust control |
| Progress | Demo, framing, waterproofing, rough-ins, installation details |
| Final | Wide reveal, details, cleaned surfaces, exterior from multiple angles |
| Team | Branded shirts, clean work posture, non-disruptive homeowner-safe context |
| Social | Vertical walkthrough, before-to-after pan, detail reveal, material explanation |

### Web Upload Standards

| Use Case | Source Minimum | Production Variants |
| --- | --- | --- |
| Hero | 1600x900 or larger | full, 1024, 640, 320 WebP |
| Gallery | 1200-1600px wide | full, 1024, 640, 320 WebP |
| Thumbnail | 800x600 preferred | 640, 320 WebP |
| Open Graph | 1200x630 | one branded crop |
| Logo | SVG source | PNG/WebP 320, 640, 1024 |

### File Naming SOP

Use this pattern:

```text
[city-or-area]-[service]-[project-context]-[phase]-[size].webp
```

Examples:

```text
terre-haute-roof-replacement-after-1024.webp
wabash-valley-custom-deck-progress-640.webp
terre-haute-kitchen-remodel-final.webp
```

Do not use:

```text
IMG_3849.JPG
newphoto.webp
roof-best-cheap-contractor.webp
final final 2.webp
```

### Contractor Staff Media Workflow

1. Capture originals on phone or camera.
2. Upload same day to the cloud project folder.
3. Rename by service, location, and phase.
4. Select the best 10-20 images per project.
5. Lightly correct exposure, crop, and vertical lines.
6. Export WebP web-ready versions.
7. Run `npm run build` or `node scripts/generate-photos.mjs` to refresh variants.
8. Review mobile hero crops before publishing.
9. Archive originals separately from web-ready files.

### Cloud Storage Structure

```text
Lucas Construction Media/
  2026/
    terre-haute-roofing/
      client-or-street-name/
        01-before/
        02-prep/
        03-progress/
        04-final/
        05-social-video/
        originals/
        web-ready/
```

### Editing Rules

- Correct exposure and white balance.
- Straighten verticals.
- Crop out distractions.
- Do not over-saturate materials.
- Do not use AI to fabricate work that was not performed.
- AI upscaling is acceptable only for real project images that need technical rescue.

---

## Performance Optimization Guide

### Performance Budget

| Metric | Target |
| --- | --- |
| Lighthouse Performance | 90+ mobile and desktop |
| LCP | Under 2.5 seconds |
| CLS | Under 0.1 |
| INP | Under 200ms |
| Hero image transfer | As small as practical without visible quality loss |
| JS growth | Reviewed before adding new client libraries |

### Optimization Checklist

- Use one primary above-the-fold image.
- Add correct `sizes` values for responsive images.
- Lazy-load below-fold galleries.
- Keep service pages mostly server-rendered.
- Avoid loading lightbox code unless a gallery needs it.
- Use transform/opacity animation only.
- Keep static asset cache headers long-lived.
- Keep API routes uncached where lead data is involved.
- Review generated `srcsets.json` after media changes.

### Lighthouse Review SOP

1. Build locally with `npm run build`.
2. Deploy preview to Vercel.
3. Test homepage, services index, one service page, projects, contact.
4. Run mobile Lighthouse or Vercel Speed Insights.
5. Fix LCP image sizing and CLS before cosmetic refinements.
6. Record any major performance issue in the handoff notes.

---

## Deployment Guide

### Local Production Validation

Run:

```bash
npm install
npm run lint
npm test
npm run build
```

Build behavior:

- `prebuild` runs `scripts/generate-photos.mjs`.
- responsive image variants are refreshed.
- Next.js compiles App Router routes.
- API route types and metadata are validated by the build.

### Vercel Setup

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Build command | `npm run build` |
| Install command | `npm install` |
| Output directory | Vercel auto-detect |
| Production branch | `main` |
| Node version | Use Vercel default compatible with Next 16 or pin in project settings if needed |

### Environment Variables

| Variable | Environment | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | Preview/Production | Recommended primary email delivery |
| `RESEND_FROM` | Preview/Production | Must be verified in Resend |
| `CONTACT_NOTIFICATION_EMAIL` | Production | Defaults to `BUSINESS.email` if omitted |
| `WEB3FORMS_KEY` | Preview/Production | Fallback form delivery |

### DNS And Domain

1. Add `hirelucasconstruction.com` and/or `www.hirelucasconstruction.com` to Vercel.
2. Configure Cloudflare DNS using Vercel’s exact required records.
3. Use DNS-only mode during initial verification if SSL issuance stalls.
4. Confirm canonical domain behavior.
5. Confirm sitemap resolves at `/sitemap.xml`.
6. Submit sitemap in Google Search Console.

### Production Smoke Test

| Test | Expected Result |
| --- | --- |
| Homepage loads | Hero media, nav, CTAs render correctly |
| Mobile nav opens | Sheet opens, links work, focus is usable |
| Services pages load | Metadata, images, content, CTAs render |
| Contact form submits | Lead reaches configured destination |
| Sitemap resolves | XML includes public routes |
| Robots resolves | Search engines can crawl public pages |
| Static images cache | Asset headers show long-lived caching |
| 404 route | Branded not-found page displays |

### Rollback Plan

- Use Vercel deployment history to promote the last known-good deployment.
- Do not change DNS during application rollbacks.
- If lead delivery fails after rollback, verify provider keys and sender domain.
- Keep a short incident note with deploy URL, failure time, and resolution.

---

## Content Management Instructions

### Non-Technical Update Map

| Content Need | Where It Lives | Who Should Edit |
| --- | --- | --- |
| Phone/email/address | `lib/constants.ts` | Developer or supervised editor |
| Services list | `lib/constants.ts` | Developer |
| Service long copy | `content/services/*.md` | Content editor with review |
| Project images | `public/images` plus generated variants | Developer/media owner |
| Testimonials | Component/data source currently in code | Developer/content owner |
| Blog posts | Blog content/helper structure | Content editor/developer |
| Legal pages | `app/privacy`, `app/terms` | Developer/legal reviewer |

### Service Update SOP

1. Confirm service name, slug, CTA, and target keyword.
2. Update `SERVICES` in `lib/constants.ts`.
3. Update or create matching Markdown in `content/services`.
4. Confirm route exists under `app/services`.
5. Add relevant images in `public/images`.
6. Add internal links from services index, homepage, and related pages.
7. Run lint, tests, and build.
8. Review mobile layout and metadata.

### Testimonial Writing Standard

Strong testimonial:

```text
Lucas Construction replaced our roof after storm damage in Terre Haute. The crew kept the property clean, explained the scope clearly, and finished exactly when they said they would.
```

Weak testimonial:

```text
Great company. Highly recommend.
```

### FAQ Standards

FAQs should answer buying objections:

- How long does the project take?
- Do you handle permits?
- Are you licensed and insured?
- What materials do you recommend?
- How do you protect the home during work?
- What areas do you serve?

Avoid filler questions that exist only for keywords.

---

## README / Copilot Instruction Package

The README should remain concise and point to this file as the source of truth. The detailed AI contributor instructions belong in `.github/copilot-instructions.md` and in the Copilot section above.

### Copilot Must Preserve

| Area | Rule |
| --- | --- |
| Brand | Charcoal/slate foundation, white text, amber/orange conversion accents |
| Architecture | App Router, server components by default, thin pages |
| Content | Business data centralized in `lib/constants.ts` |
| SEO | Unique metadata, semantic headings, LocalBusiness JSON-LD |
| Images | Local WebP/srcset workflow, no external image domains |
| Accessibility | Labels, focus states, semantic HTML, keyboard support |
| Performance | Minimal client JS, optimized media, no unnecessary libraries |
| Testing | Run lint, unit tests, and build before handoff |

### AI Workflow Recommendations

When assigning AI work, include:

- target route/component
- desired outcome
- whether this is design, SEO, performance, deployment, or content work
- constraints to preserve
- required verification commands

Recommended prompt:

```text
Update the custom cabinets service page for stronger Terre Haute local SEO and conversion.
Use existing service page patterns, preserve Tailwind brand tokens, keep images local,
add internal links where natural, and verify with npm run lint, npm test, and npm run build.
```

---

## Future Scaling Roadmap Detail

### Phase 1: Launch Hardening

| Initiative | Description | Success Metric |
| --- | --- | --- |
| Production analytics | Vercel Analytics and Search Console | Traffic and conversion visibility |
| Form monitoring | Verify lead delivery and failures | No lost leads |
| Review workflow | Staff script for requesting reviews | More service-specific Google reviews |
| Project gallery expansion | Add real before/after projects | Higher trust and engagement |

### Phase 2: Lead Operations

| Initiative | Description | Success Metric |
| --- | --- | --- |
| CRM integration | Send leads to HubSpot, Jobber, ServiceTitan, or Airtable | Faster follow-up |
| Quote prequalification | Service, budget, timeline, location fields | Better lead quality |
| Online scheduling | Consultation booking | Reduced phone tag |
| Financing links | Payment/financing partner CTAs | Higher large-project close rate |

### Phase 3: Customer Experience

| Initiative | Description | Success Metric |
| --- | --- | --- |
| Customer portal | Project photos, milestones, documents | Better communication |
| Project dashboards | Internal job status tracking | Less admin overhead |
| Automated updates | Email/SMS milestone notifications | Fewer manual check-ins |
| Review automation | Post-project review request flow | More reviews |

### Phase 4: Market Expansion

| Initiative | Description | Success Metric |
| --- | --- | --- |
| Multi-location SEO | Expand city/service pages responsibly | More local rankings |
| AI blog pipeline | Draft posts from real project notes | Consistent content cadence |
| Service-area proof libraries | Photos/reviews tagged by city and service | Stronger local relevance |
| Sales dashboard | Attribution, close rate, service demand | Better marketing investment |

### Scaling Guardrails

- Do not create location pages without unique proof.
- Do not automate blog publishing without human review.
- Do not add integrations without logging and failure alerts.
- Do not let new UI patterns drift from the existing design system.
- Do not make staff edit code without documented steps and review.
