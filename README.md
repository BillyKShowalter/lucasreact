# Lucas Construction Website

Production-ready marketing site for Lucas Construction (Terre Haute, IN) built with Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, and ShadCN-inspired UI components.

## Requirements covered
- Lead-gen focused homepage with hero, trust bar, services, projects, testimonials, service area, and CTA
- Dedicated service pages for Roofing & Exteriors, Remodels & Additions, New Construction, and Deck Building
- Projects gallery and contact page with validated React Hook Form + Zod form posting to `/api/contact`
- SEO: metadata per page, JSON-LD LocalBusiness schema, sitemap, and robots
- Performance: `next/image` everywhere, remote patterns configured, local fonts to avoid external build fetches

## Running locally
```bash
npm install
npm run dev
```

## Quality
```bash
npm run lint
npm run build
```
