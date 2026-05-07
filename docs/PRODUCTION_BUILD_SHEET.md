# LucasReact Production Build Sheet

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
