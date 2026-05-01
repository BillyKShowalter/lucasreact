## Purpose

This file helps AI coding agents become productive quickly in the Lucas Construction Next.js app.
Follow the concrete, repository-specific guidance below when making edits or proposing changes.

## High-level Architecture

- Next.js 16 App Router project (see `next.config.ts`). Routes live under `app/`.
- UI Components: ShadCN-inspired base components using Tailwind, `clsx`, `tailwind-merge`, `class-variance-authority`, and `framer-motion`. UI primitives live in `components/ui/` (e.g., `button.tsx`, `input.tsx`), with feature components in `components/`.
- Content & Data: `lib/constants.ts` manages business info, services, and projects. Markdown files (`content/services/`, etc.) parsed with `gray-matter`. Let `lib/seo.ts` handle generic SEO tagging and JSON-LD injection for `app/layout.tsx`.
- Imagery & Assets: Local-first strategy. Production images in `public/images`. A build step (`npm run prebuild`) runs `scripts/generate-photos.mjs` to create responsive srcsets. Do NOT use `next/image` remote patterns unless strictly necessary.

## Developer Workflows & Commands

- **Local Dev:** `npm run dev:watch` runs Next.js through `nodemon` for better file-based hot reloads.
- **Testing:** `npm test` runs Vitest.
- **Assets/Pre-build:**
  - `npm run clean:assets` runs `scripts/clean-assets.mjs`.
  - `node scripts/generate-logos.js` regenerates fallback raster logos.
  - `npm run gen:webm` runs ffmpeg for hero loops.
- **Deploy:** Ready for Vercel. `speed-insights` measures performance via `@vercel/speed-insights`.

## Key Conventions & Patterns

- **Client vs Server Components:** Adhere strictly to App Router boundaries. Keep explicit `"use client"` directives in interactive files (e.g., `components/ContactForm.tsx`).
- **Form Validation:** Use `react-hook-form` paired with `zod`. Crucially, UI clients (`components/ContactForm.tsx`) and API handlers (`app/api/contact/route.ts`) must enforce the same schema shape.
- **Icons:** Use `lucide-react` for UI icons.
- **Styling:** Design tokens defined in `tailwind.config.js`. Update paths there if you create new directories with Tailwind classes. Local system web fonts are preferred to avoid remote fetches.

## Integrations & Contact Forms

- The endpoint `app/api/contact/route.ts` captures leads.
- It prioritizes `Resend` integration (`RESEND_API_KEY`, `RESEND_FROM`) and falls back to Web3Forms (`WEB3FORMS_KEY`).
- Update `.env.local` to override environment settings. Do not commit secrets.
- Business configuration (`BUSINESS.legalName`, `BUSINESS.email`) is localized strictly within `lib/constants.ts` and drives footer, terms context, and contact routings.

## Rules for AI Edits

- Preserve `"use client"` directives; removing them breaks stateful hooks (`useState`, `useForm`).
- When introducing a new service/page, add the route under `app/services/[slug]/page.tsx` and integrate its reference into `lib/constants.ts::SERVICES`.
- Be conservative modifying `lib/constants.ts` and `lib/seo.ts` - these dictate legal compliance and marketing representation.
- Read `README.md` and `app/layout.tsx` for core layout and project scripts logic if stuck.

