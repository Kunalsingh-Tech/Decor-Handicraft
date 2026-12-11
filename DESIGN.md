# DECOR HANDICRAFT — PROJECT YEAR 3000 ULTRA DESIGN SYSTEM (`DESIGN.md`)

**Brand:** DECOR (`DECOR HANDICRAFT`)  
**Tagline:** *"Crafted Beyond Time."*  
**Secondary Tagline:** *"Timeless Craftsmanship. Extraordinary Living."*  
**Design Engine:** Google Stitch + Next.js App Router + Tailwind CSS + Motion + Three.js  
**Design Ambition:** A billion-dollar luxury digital showroom from the year 3000 — combining Apple-level visual polish, Amazon-level frictionless utility, Myntra-level tactile mobile discovery, and architectural editorial restraint.

---

## 1. Visual Identity & Color System

### Core Brand Palette
| Token | Name | Hex | Role |
| :--- | :--- | :--- | :--- |
| `--color-obsidian` | Obsidian Black | `#080808` | Primary canvas, immersive gallery backdrop, preloader background |
| `--color-charcoal` | Graphite Charcoal | `#292725` | Elevated surfaces, architectural cards, frosted glass base (`rgba(41,39,37,0.72)`) |
| `--color-charcoal-deep` | Deep Atelier Slate | `#141312` | Secondary alternating sections, drawers, bottom sheets |
| `--color-gold` | Royal Champagne Gold | `#C9A96E` | Primary metallic accent, CTAs, active borders, wordmark glow, specular highlights |
| `--color-gold-light` | Burnished Champagne | `#E2C999` | Hover highlights, kinetic shimmer crest |
| `--color-copper` | Brushed Copper | `#B87333` | Secondary metallic warmth, tactile badges, dual-tone metallic gradients |
| `--color-ivory` | Luxury Ivory | `#F5EFE6` | Primary editorial headline & high-contrast body text on obsidian |
| `--color-ivory-muted` | Warm Parchment | `#B8AFA3` | Supporting metadata, specifications, secondary copy (WCAG AA compliant on `#080808`) |
| `--color-border-hairline` | Hairline Gold | `rgba(201, 169, 110, 0.18)` | Fine metallic architectural borders |
| `--color-border-active` | Illuminated Gold | `rgba(201, 169, 110, 0.55)` | Active/focused interactive borders |

### Strictly Forbidden Visual Patterns
- No neon cyber/gaming glows (`#00FF00`, `#FF00FF`, electric cyan).
- No loud rainbow gradients, playful cartoons, or cluttered coupon banners.
- **No total catalog product counts anywhere in the UI** (never display "500 products", "120+ items", or search/filter result counts).
- No fake urgency, fake discounts, fake ratings, or fake customer login walls.

---

## 2. Typography System

- **Display & Editorial Headings:** `Cormorant Garamond`, `Playfair Display`, serif  
  - Tracking: `-0.02em` for hero headlines; `+0.18em` to `+0.32em` uppercase for luxury wordmark and eyebrow labels.
- **UI & Body Copy:** `Manrope`, `Inter`, sans-serif  
  - Crisp geometric clarity for specifications, navigation, filters, and long-form editorial craft stories.
- **Product Pricing:** Tabular numerals (`font-variant-numeric: tabular-nums`) in `Manrope` (600 weight) for instant USD (`$`) / INR (`₹`) alignment and animated transitions.

### Responsive Type Scale
| Token | Mobile (`320px–430px`) | Tablet (`768px`) | Desktop (`1024px–1920px+`) |
| :--- | :--- | :--- | :--- |
| `display-hero` | `2.5rem` (40px) / `1.05` | `3.75rem` (60px) / `1.02` | `5.25rem` (84px) / `0.98` |
| `headline-lg` | `1.75rem` (28px) / `1.15` | `2.5rem` (40px) / `1.1` | `3.25rem` (52px) / `1.08` |
| `headline-md` | `1.375rem` (22px) / `1.2` | `1.75rem` (28px) / `1.18` | `2.125rem` (34px) / `1.15` |
| `title-card` | `1rem` (16px) / `1.3` | `1.125rem` (18px) / `1.3` | `1.25rem` (20px) / `1.25` |
| `body-editorial` | `0.9375rem` (15px) / `1.65` | `1rem` (16px) / `1.65` | `1.0625rem` (17px) / `1.7` |
| `label-micro` | `0.6875rem` (11px) / `+0.18em` | `0.75rem` (12px) / `+0.2em` | `0.75rem` (12px) / `+0.22em` |

---

## 3. Spacing, Layout & Breakpoint Grid

### Breakpoints (Mobile-First Priority)
- `320px` (Compact mobile) — single column, 16px outer gutter, 44px minimum touch targets
- `375px` / `390px` / `430px` (Standard & Max iOS/Android) — 2-column compact luxury product grid with 12px gap or edge-to-edge editorial swipe carousels
- `768px` (Tablet) — 2–3 column adaptive grid, split gallery + drawer specs
- `1024px` (Laptop) — 3-column catalog grid, sticky desktop header, mega-menu enabled
- `1440px` (Desktop) — 4-column architectural catalog grid, `1360px` max-width container
- `1920px` & Ultrawide (`2560px+`) — `1680px` gallery max-width with generous negative space margins

### Safe Mobile Chrome Architecture
- Top mobile bar: `56px` height, frosted obsidian glass (`backdrop-filter: blur(20px)`), centered `DECOR` wordmark, left menu/search trigger, right currency pill (`$/₹`) + bag badge.
- Floating bottom navigation bar (mobile `< 768px`): `64px` pill dock floating `12px` above safe-area-inset-bottom with 5 thumb-zone destinations: **Home**, **Explore**, **Search**, **Wishlist**, **Bag**.
- Sticky mobile PDP action bar: displays live converted price + instant **Add to Bag** + **WhatsApp Inquiry** CTA.

---

## 4. Component Library & Interactive States

### Buttons
1. **Primary Metallic CTA (`btn-champagne`)**: Linear sheen `#C9A96E` → `#E2C999` → `#B87333` with `#080808` ink, magnetic cursor pull on desktop, `scale(0.97)` spring press, subtle specular sweep on hover.
2. **Architectural Ghost CTA (`btn-obsidian-outline`)**: `#080808` / translucent `#292725`, `1px solid rgba(201,169,110,0.45)`, border illumination draw on hover, ivory text.
3. **WhatsApp Concierge CTA (`btn-whatsapp-luxury`)**: Deep obsidian-emerald-gold accent with live product/bag context pre-filled.
4. **Icon Action Button (`44x44px` min tap target)**: Distinct `default`, `hover` (gold ring + subtle lift), `focus-visible` (`2px solid #C9A96E` offset `2px`), `active/pressed` (`scale(0.94)`).

### Product Card Variants
- **Compact Mobile Native Card**: `3:4` aspect ratio, edge-to-edge studio shot, floating top-right heart toggle, subtle material badge, clean title + live converted price, zero clutter.
- **Architectural Desktop Spotlight Card**: Secondary angle crossfade on hover, subtle 3D perspective tilt + cursor spotlight radial gradient, quick-view & compare triggers, golden hairline reveal.
- **Editorial Horizontal Feature Card**: Wide `16:10` or split card for Signature Collection & Room Inspirations.
- **Strict Rule**: No stock counts, no star ratings, no fake discount percentages. Only genuine status (`Available by Inquiry`, `Made to Order`, `Staging Preview`).

### Gallery, Drawers & Overlays
- **6-Position Product Gallery**: Front studio, Side angle, Top/alt angle, Close-up texture, Lifestyle context, Scale/dimension reference. Supports swipe, pinch-to-zoom, magnifying loupe on desktop, full-screen lightbox, keyboard arrows, and shimmer skeletons.
- **Mobile Bottom Sheets**: Spring-animated (`cubic-bezier(0.22, 1, 0.36, 1)`) filter, sort, variant, and currency sheets with drag handle and backdrop blur.
- **Full-Screen Search Overlay**: Typo-tolerant instant results, recent searches, material/SKU/collection pills, zero result-count numbers.

### Empty, Loading & Error States
- **Loading Skeletons**: Dark graphite `#1A1918` shimmer bands with `#292725` champagne glint (`prefers-reduced-motion` falls back to static pulse).
- **Empty Wishlist / Bag / Compare / Search**: Architectural gold line-art icon, editorial message, single primary CTA back to curated collections.
- **404 Error State**: Cinematic obsidian canvas, animated golden stroke numeral `404`, `"Lost Beyond Time"`, quick links to Collections and Homepage.

---

## 5. Year 3000 Motion Guidelines

- **Preloader**: Deep obsidian `#080808` → floating subtle gold dust → SVG stroke draw of `DECOR` + `HANDICRAFT` fade → smooth dissolve (`<= 1.4s` on first visit, skipped or instant on repeat/reduced-motion so LCP stays fast).
- **GPU-Only Properties**: Animate `transform` and `opacity` exclusively; suspend offscreen particle/3D canvases via `IntersectionObserver`.
- **Adaptive Performance**: Disable heavy WebGL/cursor trails on touch devices, low-memory (`deviceMemory <= 2`), or `prefers-reduced-motion: reduce`.
- **Easing Curves**:
  - Entrance: `cubic-bezier(0.16, 1, 0.3, 1)` (luxury deceleration)
  - Micro-interaction: spring (`stiffness: 380, damping: 28`)
  - Press feedback: `scale(0.97)` over `120ms`
