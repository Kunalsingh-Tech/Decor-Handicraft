# DECOR HANDICRAFT — Project Year 3000 Ultra

A mobile-first, luxury handicraft digital showroom built with **Google Stitch** design tokens (`DESIGN.md` + `stitch-designs/stitch-tokens.json`), **Next.js App Router (TypeScript)**, **Tailwind CSS**, **Motion**, and lazy-loaded **Three.js**.

## Verified Business Configuration
- **Brand:** DECOR (`DECOR HANDICRAFT`)
- **Owner:** Abdullah
- **Phone / WhatsApp:** `+91-73106-46809` (`https://wa.me/917310646809`)
- **Country:** India
- **Currencies:** `USD ($)` default, `INR (₹)` secondary (configurable via `NEXT_PUBLIC_USD_TO_INR_RATE`)
- **Guest Experience:** Customer login, registration, and OTP are intentionally disabled.

## Replacing Staging Catalog Data with Owner-Verified Inventory
The development catalog (`src/data/products.json`) contains 500 unique staging demonstration records marked `verificationStatus: "staging-demonstration"`.
- Staging products automatically carry `robots: noindex` and are excluded from `sitemap.xml` / `sitemap-products.xml`.
- To publish an owner-approved item, replace its imagery/pricing/specs in `src/data/products.json`, set `verificationStatus: "verified"` (and `isConceptImagery: false` on verified photos), and rebuild. Verified items are automatically indexed with `Product` JSON-LD and added to the XML sitemaps.

## Scripts
- `npm run dev` — Start local development server
- `npm run typecheck` — Run TypeScript compiler verification
- `npm run build` — Build static production output
- `npm run start` — Serve production build
- `node scripts/verify-catalog.mjs` — Validate catalog uniqueness, 6-position image integrity, and guest-only compliance
