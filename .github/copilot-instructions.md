## Purpose

This file helps AI coding agents become productive quickly in the Lucas Construction Next.js app.
Follow the concrete, repository-specific guidance below when making edits or proposing changes.

## High-level architecture

- Next.js 14 App Router project (see `next.config.ts`). Top-level pages live under `app/`.
- Layout & global wiring: `app/layout.tsx` includes `Navbar`, `Footer`, `LeadButtons` and injects JSON-LD from `lib/seo.ts`.
- UI components live in `components/`. Primitive UI controls live in `components/ui/` (e.g., `button.tsx`, `input.tsx`).
- Data/constants: `lib/constants.ts` (business info, services, projects). SEO helpers in `lib/seo.ts`.
- API routes use the App Router under `app/api/` (example: `app/api/contact/route.ts`). These run server-side.

## Key conventions & patterns (be specific)

- Client vs Server components: files that use browser-only hooks include `"use client"` at the top (see `components/ContactForm.tsx`). Preserve this when moving code to client.
- Form validation: uses `react-hook-form` + `zod` (`components/ContactForm.tsx` and `app/api/contact/route.ts` share the same validation shape). Keep schema shape consistent between client and server.
- Styling: Tailwind with design tokens in `tailwind.config.js`. Update content paths there when adding new directories.
- Images: `next/image` is used and remote images are allowed via `next.config.ts.remotePatterns` (Unsplash is configured). If adding new remote hosts, update `next.config.ts`.
- Icons: `lucide-react` is used via `lib/constants.ts` and components.

## Developer workflows & commands

- Install & dev server
  - npm install
  - npm run dev (starts Next dev server)
- Build / lint
  - npm run build
  - npm run lint (uses ESLint)
- Test
  - npm test (runs vitest once)
  - npm run test:watch (runs vitest in watch mode)
  - Tests live in the `tests/` directory and use vitest + @testing-library/react (React 19 compatible v16).

## Integration points & gotchas

- Contact API is a stub: `app/api/contact/route.ts` logs leads to the server console. When wiring to an email/CRM, add environment variables (use `.env.local`) and do not commit secrets.
- Metadata & JSON-LD: `lib/seo.ts` drives page metadata and the JSON-LD injected in `app/layout.tsx`. Edit there to change site-wide SEO attributes.
- Fonts: project prefers local fonts (see `app/globals.css`) — avoid adding remote font fetches which can affect builds.

## How to make safe changes (examples)

- To add a new service page: add a file under `app/services/<slug>/page.tsx` and update `lib/constants.ts::SERVICES` with the `slug`, `href` and `image`.
- To change contact behavior: update `app/api/contact/route.ts` and add env variables for provider keys; update `components/ContactForm.tsx` only if the request shape changes — keep validation in sync.
- To add a new UI primitive: put it in `components/ui/` and add Tailwind tokens as needed in `tailwind.config.js`.

## Editing rules for AI agents

- Preserve explicit `"use client"` directives when present. Removing them will change runtime behavior.
- Keep TypeScript types consistent. The project uses TypeScript 5 and Next 16. Avoid proposals that require major upgrades unless explicitly requested.
- Be conservative editing `lib/constants.ts` and `lib/seo.ts` — these contain business-facing copy and metadata.
- If you add remote image hosts, update `next.config.ts.remotePatterns`.

## Files to read first (quick path)

- `README.md` — project overview and scripts
- `app/layout.tsx` — global layout, JSON-LD injection
- `app/api/contact/route.ts` — example server API route
- `components/ContactForm.tsx` — client form + validation
- `lib/seo.ts` and `lib/constants.ts` — SEO and business data
- `tailwind.config.js`, `next.config.ts`, `package.json` — build and runtime config

## When in doubt

- Run the dev server (`npm run dev`) and exercise the site locally. The contact endpoint writes to server console for quick verification.
- Ask for clarification if a change affects SEO copy, business contact info, or outbound integrations (email/CRM).

-- End of instructions --
