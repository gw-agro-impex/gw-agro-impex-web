# G&W Agro Impex — CLAUDE.md

Project context for Claude Code. Read this before making any changes.

---

## Project Overview

Production website for **G&W Agro Impex Pvt. Ltd.**, an agriculture machinery export company based in Amdabad (Shirur), Maharashtra, India. The site showcases products (tractors, excavators, backhoes, skid steers, generators, etc.) and lets buyers send inquiries via a two-step modal or the contact form — both email `exports@gwagroimpex.com` via Resend.

Built on the **Lovable** platform (AI-assisted frontend builder). The repo is deployed and served through Lovable's infrastructure.

---

## Tech Stack (exact versions)

| Package              | Version         |
| -------------------- | --------------- |
| React                | 19.2.0          |
| react-dom            | 19.2.0          |
| TanStack Router      | 1.168.25        |
| TanStack Start (SSR) | 1.167.50        |
| TanStack Query       | 5.83.0          |
| Vite                 | 8.0.16          |
| Tailwind CSS         | 4.2.1           |
| @tailwindcss/vite    | 4.2.1           |
| lucide-react         | 0.575.0         |
| react-icons          | (FaWhatsapp)    |
| TypeScript           | 5.8.3           |
| clsx                 | 2.1.1           |
| tailwind-merge       | 3.5.0           |
| resend               | 6.x             |
| zod                  | 3.24.2          |
| Nitro (server)       | 3.0.260603-beta |

> shadcn/ui (Radix) and react-hook-form have been fully removed. All forms use controlled `useState`.

---

## Architecture

### Routing

- **TanStack Router v1** with **file-based routing** — routes are in `src/routes/`
- `__root.tsx` is the root layout (Navbar + Footer + WhatsApp button wrapped around all pages)
- `routeTree.gen.ts` is **auto-generated** by `@tanstack/router-plugin` — never edit it manually
- `start.ts` / `server.ts` are TanStack Start SSR entry points

### Child Route Pattern

`products.$slug.tsx` is a child of `products.tsx`. TanStack Router renders the parent first, so `products.tsx` checks the pathname and delegates to `<Outlet />` for detail pages. All hooks must be called before the early return:

```tsx
const pathname = useRouterState({ select: (s) => s.location.pathname })
// ... all useState/useMemo calls first ...
if (pathname.startsWith("/products/")) return <Outlet />
```

### Tailwind CSS v4

- **No `tailwind.config.ts`** — configuration lives entirely in `src/styles.css` inside `@theme inline`
- Content scanning: `@source "../src"` at top of styles.css
- CSS custom properties directly map to utility class names:
  - `--font-heading` → `font-heading` class
  - `--font-body` → `font-body` class
  - `--color-primary` → `bg-primary`, `text-primary`, etc.
- `@layer base` sets global font rules including form elements

### Font System

- **Space Grotesk** — headings (`font-heading`), loaded via Google Fonts `<link>` in `__root.tsx`
- **DM Sans** — body/UI (`font-body`, `font-sans`), same `<link>`
- Fonts are loaded in `__root.tsx` head (not `@import` in CSS — correct for SSR)

### Design Tokens (src/styles.css)

```
--color-primary:    #2E7D32  (dark green — CTAs, active states)
--color-accent:     #F9A825  (amber — labels, highlights)
--color-dark:       #1C1C1C  (near-black — hero overlays, dark buttons)
--color-olive:      #558B2F  (medium green — contact card)
--color-muted:      #F9F9F9  (off-white backgrounds)
--color-border:     #e5e5e5
--color-whatsapp:   #25D366
```

### cn() utility

`src/lib/utils.ts` — `clsx` + `tailwind-merge`. Always use `cn()` when conditionally combining classes.

---

## File Structure

```
src/
  routes/
    __root.tsx          Root layout — Navbar, Footer, WhatsApp button, head tags, error boundary
    index.tsx           Home page (hero video, about, categories, featured products, testimonials)
    products.tsx        Products listing with sidebar filter + parent for child route
    products.$slug.tsx  Product detail page (dynamic route, child of products.tsx)
    contact.tsx         Contact page (info cards, Google Maps embed, contact form)
  components/
    Navbar.tsx          Sticky header — desktop nav + hamburger mobile menu
    Footer.tsx          4-column grid footer — categories pulled from products.ts
    InquiryModal.tsx    Two-step inquiry modal (order details → contact info → success)
    ProductCard.tsx     Reusable product card — opens InquiryModal on "Send Inquiry"
    PartnerMarquee.tsx  Auto-scrolling brand strip (CSS animation, not JS)
    StatsTicker.tsx     4-stat dark section (500+ products, 1000+ clients, etc.)
    WhatsAppButton.tsx  Fixed bottom-right circle, tooltip on hover
    UtilityBar.tsx      (reserved — not yet used on pages)
  lib/
    products.ts         Product catalog — 30+ products, 9 categories, getProduct(slug)
    email.ts            Server functions: sendProductInquiry, sendContactInquiry + HTML templates
    utils.ts            cn() helper
    error-capture.ts    Lovable platform error capture — do not modify
    error-page.ts       Lovable platform error page helper — do not modify
    lovable-error-reporting.ts  Lovable telemetry — do not modify
  assets/
    gw-logo.jpeg        Logo — imported directly (Vite fingerprints it)
  styles.css            Tailwind v4 config + global base styles + marquee keyframe
  routeTree.gen.ts      Auto-generated — DO NOT EDIT

public/
  products/             Product images: {slug}.jpg, category-*.jpg, placeholder.svg
  favicon.svg           SVG favicon
  hero-video.mp4        Home hero background video
  about-image-v2.png    About section image
  products-hero.jpg     Products page hero
  contact-us-bg.jpg     Contact page hero
  get-in-touch.jpg      CTA banner background
  review-1/2/3.jpg      Testimonial backgrounds

.claude/
  agents/
    design-guardian.md  Proactive agent — reviews UI changes for design consistency
    engineering.md      Agent — reviews routing, server functions, hydration, TypeScript
  commands/
    project-overview.md /project-overview skill — full project onboarding for new developers
```

---

## Key Decisions & Constraints

### Dynamic Tailwind classes are forbidden

Tailwind v4 scans source files statically. Never construct class names at runtime:

```tsx
// BAD — class won't be generated
<div className={`text-${color}-500`} />

// GOOD — write full static class strings
<div className="text-primary" />
```

### Overflow-hidden on hero sections

The Home hero section intentionally has NO `overflow-hidden`. The floating info card uses `-bottom-8` (extends 32px below the section boundary). The next section compensates with `pt-32`. Adding `overflow-hidden` back clips the card — don't do it.

### border-input is undefined

`--color-input` is never defined in styles.css. Use `border-border` instead.

### SSR hydration — invalid HTML breaks event handlers

This app uses server-side rendering. Invalid HTML causes the browser to restructure the DOM before React hydrates it — resulting in a mismatch where all `onClick` handlers silently fail to attach.

Common traps:
- `<dt>`/`<dd>` outside a `<dl>` — use `<span>` instead
- `<p>` wrapping block elements — invalid, browser restructures
- `<head suppressHydrationWarning>` in `__root.tsx` handles browser extension attribute injection — do not remove it

### Logo import

The logo is imported directly as `gw-logo.jpeg` (Vite fingerprints it). The old `gw-logo.asset.json` approach used a Lovable CDN path that only resolved on Lovable's servers — it has been removed.

### Responsive breakpoint pattern used throughout

```
text-4xl sm:text-5xl md:text-6xl     (page hero h1s)
text-3xl sm:text-5xl md:text-7xl     (home hero h1 — longer text)
grid-cols-1 sm:grid-cols-2 md:grid-cols-3   (3-column grids)
grid-cols-1 sm:grid-cols-2 lg:grid-cols-4   (4-column grids)
```

---

## Email Service

Two inquiry flows both send to `exports@gwagroimpex.com` via Resend:

- **Product inquiry** — `InquiryModal.tsx` → `sendProductInquiry` server function
- **Contact form** — `contact.tsx` → `sendContactInquiry` server function

Server functions use `createServerFn` from `@tanstack/react-start`. The correct method is `.inputValidator()` (not `.validator()`). Inputs are validated with Zod schemas.

**Required environment variable:**
```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
```
- Local: add to `.env` (gitignored)
- Production: add in Lovable platform environment settings
- Domain `gwagroimpex.com` must be verified in Resend dashboard for `noreply@gwagroimpex.com` to send

---

## What Still Needs Work

### Medium Priority

1. **WhatsApp number** — Confirm the number in `WhatsAppButton.tsx` and `products.$slug.tsx` is the real business WhatsApp.
2. **Product images** — Some products may still use placeholder images. Replace with real photos in `public/products/`.
3. **Partner logos** — `PartnerMarquee` shows text brand names. Replace with actual brand logo images.
4. **Inquiry file attachment** — `InquiryModal` has a file upload field (UI only). Wire it up to actually attach the file to the Resend email.

### Low Priority / Nice to Have

5. **Animation on scroll** — Consider Intersection Observer-based fade-in for sections (or `motion` library).
6. **SEO per-page meta** — `__root.tsx` has global OG tags. Add page-specific `og:title` / `og:description` in each route's `head()`.

---

## Commands

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

---

## Lovable Platform Notes

The project was originally scaffolded on [Lovable](https://lovable.dev) but is now fully independent.

**Removed:** `@lovable.dev/vite-tanstack-config` — replaced with a standard `vite.config.ts` using `@tanstack/react-start/plugin/vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, and `vite-tsconfig-paths`.

**Remaining Lovable files (safe to leave):**
- `src/lib/error-capture.ts`, `error-page.ts` — used by `src/server.ts` for SSR error handling; not Lovable-specific
- `src/lib/lovable-error-reporting.ts` — calls `window.__lovableEvents?.captureException?.()` which is a no-op outside Lovable; used in `__root.tsx` error boundary

These three files can be deleted in the future if you want a fully clean codebase, but you'd need to replace the error boundary and SSR error handler with your own implementation.
