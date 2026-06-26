# G&W Agro Impex — CLAUDE.md

Project context for Claude Code. Read this before making any changes.

---

## Project Overview

Production website for **G&W Agro Impex Pvt. Ltd.**, an agriculture machinery export company based in Amdabad (Shirur), Maharashtra, India. The site showcases products (tractors, excavators, backhoes, skid steers, generators, etc.) and lets buyers send inquiries via a two-step modal or the contact form — both email `exports@gwagroimpex.com` via Resend.

Built with **Next.js 15 App Router** and deployed on **Vercel** (free tier, full SSR support).

---

## Tech Stack (exact versions)

| Package              | Version  |
| -------------------- | -------- |
| Next.js              | 15.5.19  |
| React                | 19.2.0   |
| react-dom            | 19.2.0   |
| Tailwind CSS         | 4.2.1    |
| @tailwindcss/postcss | 4.2.1    |
| lucide-react         | 0.575.0  |
| react-icons          | 5.6.0    |
| TypeScript           | 5.8.3    |
| clsx                 | 2.1.1    |
| tailwind-merge       | 3.5.0    |
| resend               | 6.x      |
| zod                  | 3.24.2   |

> All TanStack, Vite, Lovable, and shadcn/ui dependencies have been fully removed. All forms use controlled `useState`. Email uses Next.js Route Handlers.

---

## Architecture

### Routing — Next.js App Router

Routes live in `src/app/` (the `src/` directory convention is used, so Next.js reads `src/app/` as the app root):

| File | URL |
|---|---|
| `src/app/page.tsx` | `/` |
| `src/app/products/page.tsx` | `/products` |
| `src/app/products/[slug]/page.tsx` | `/products/:slug` |
| `src/app/contact/page.tsx` | `/contact` |
| `src/app/api/inquiries/product/route.ts` | `POST /api/inquiries/product` |
| `src/app/api/inquiries/contact/route.ts` | `POST /api/inquiries/contact` |
| `src/app/layout.tsx` | Root layout — Navbar + Footer + WhatsApp |
| `src/app/not-found.tsx` | 404 page |
| `src/app/error.tsx` | Error boundary |

### Server vs Client Components

Next.js App Router uses React Server Components by default. Components that use hooks, event handlers, or browser APIs must opt in with `"use client"` at the top.

**Client components (`"use client"`):**
- `Navbar.tsx` — uses `useState`, `usePathname`
- `Footer.tsx` — has `onSubmit` in subscribe form
- `WhatsAppButton.tsx` — hover state
- `InquiryModal.tsx` — multi-step form state
- `ProductCard.tsx` — modal open state, `useRouter`
- `HomeContent.tsx` — `onError` handlers on images
- `ProductsContent.tsx` — filter state (`useState`, `useMemo`)
- `ProductDetailContent.tsx` — modal open state
- `ContactContent.tsx` — form state

**Server components (no directive):**
- All `src/app/*/page.tsx` files — export `metadata`, render client content components
- `src/app/layout.tsx` — root layout
- `src/app/api/*/route.ts` — route handlers

### Page Split Pattern

Because `export const metadata` and `"use client"` cannot coexist in the same file, every page uses a two-file pattern:

```
src/app/products/page.tsx       ← server component: exports metadata, renders <ProductsContent />
src/components/ProductsContent.tsx  ← "use client": all interactive JSX lives here
```

### Tailwind CSS v4

- **No `tailwind.config.ts`** — configuration lives entirely in `src/app/globals.css` inside `@theme inline`
- Content scanning: `@source "../"` (scans from `src/app/` up to `src/`, covering all components)
- CSS custom properties map directly to utility class names:
  - `--color-primary` → `bg-primary`, `text-primary`, etc.
  - `--font-heading` → `font-heading` class
- `@layer base` sets global font rules including form elements

### Path Alias

`@/*` maps to `src/*` (set in `tsconfig.json`). Use it in all `src/app/` imports:

```tsx
import { Navbar } from "@/components/Navbar";
import { getProduct } from "@/lib/products";
```

### Font System

- **Space Grotesk** — headings (`font-heading`), loaded via Google Fonts `<link>` in `src/app/layout.tsx`
- **DM Sans** — body/UI (`font-body`, `font-sans`), same `<link>`
- Fonts are loaded in the layout `<head>` (not `@import` in CSS — correct for SSR)

### Design Tokens (`src/app/globals.css`)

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
  app/
    layout.tsx          Root layout — Navbar, Footer, WhatsApp button, head tags, metadata
    page.tsx            Home page (renders HomeContent)
    globals.css         Tailwind v4 config + design tokens + global base styles
    not-found.tsx       404 page
    error.tsx           Error boundary (client component)
    products/
      page.tsx          Products listing page (renders ProductsContent)
      [slug]/
        page.tsx        Product detail page (generateMetadata + renders ProductDetailContent)
    contact/
      page.tsx          Contact page (renders ContactContent)
    api/
      inquiries/
        product/
          route.ts      POST handler — product inquiry email via Resend
        contact/
          route.ts      POST handler — contact form email via Resend
  components/
    Navbar.tsx          Sticky header — desktop nav + hamburger mobile menu
    Footer.tsx          4-column grid footer — categories pulled from products.ts
    HomeContent.tsx     Home page JSX — hero video, about, categories, featured, testimonials
    ProductsContent.tsx Products listing — sidebar filter + product grid (client component)
    ProductDetailContent.tsx  Product detail JSX — specs, sub-models, related products
    ContactContent.tsx  Contact form — info cards, Google Maps embed, form
    InquiryModal.tsx    Two-step inquiry modal (order details → contact info → success)
    ProductCard.tsx     Reusable product card — opens InquiryModal on "Send Inquiry"
    PartnerMarquee.tsx  Auto-scrolling brand strip (CSS animation, not JS)
    StatsTicker.tsx     4-stat dark section
    WhatsAppButton.tsx  Fixed bottom-right circle, tooltip on hover
  lib/
    products.ts         Product catalog — 30+ products, 9 categories, getProduct(slug)
    email-server.ts     Pure email functions + Zod schemas + HTML templates (used by API routes)
    utils.ts            cn() helper
  assets/
    gw-logo.jpeg        Logo — imported as Next.js static asset (next/image handles it)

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
    engineering.md      Agent — reviews routing, API routes, hydration, TypeScript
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

### suppressHydrationWarning on head

`<head suppressHydrationWarning>` in `src/app/layout.tsx` handles browser extension attribute injection (e.g. code locator tools). Do not remove it.

### border-input is undefined

`--color-input` is never defined. Use `border-border` instead.

### SSR hydration — invalid HTML breaks event handlers

Invalid HTML causes the browser to restructure the DOM before React hydrates it — resulting in a mismatch where all `onClick` handlers silently fail to attach.

Common traps:
- `<dt>`/`<dd>` outside a `<dl>` — use `<span>` instead
- `<p>` wrapping block elements — invalid, browser restructures

### Logo import

The logo is imported as `import logoSrc from "../assets/gw-logo.jpeg"` and used with `next/image`. The `Image` component handles sizing and optimisation automatically.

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

- **Product inquiry** — `InquiryModal.tsx` → `fetch('/api/inquiries/product', { method: 'POST' })` → `src/app/api/inquiries/product/route.ts`
- **Contact form** — `ContactContent.tsx` → `fetch('/api/inquiries/contact', { method: 'POST' })` → `src/app/api/inquiries/contact/route.ts`

Both route handlers validate with Zod schemas defined in `src/lib/email-server.ts`, then call the pure send functions in the same file.

**Required environment variable:**
```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
```
- Local: add to `.env` (gitignored)
- Production: add in Vercel environment variable settings
- Domain `gwagroimpex.com` must be verified in Resend dashboard for `noreply@gwagroimpex.com` to send

**Adding a new email type:**
1. Add a Zod schema and `send*Email()` function to `src/lib/email-server.ts`
2. Create `src/app/api/inquiries/[type]/route.ts` with a `POST` handler
3. Call `fetch('/api/inquiries/[type]', ...)` from the client component

---

## What Still Needs Work

### Medium Priority

1. **WhatsApp number** — Confirm the number in `WhatsAppButton.tsx` and `ProductDetailContent.tsx` is the real business WhatsApp.
2. **Product images** — Some products may still use placeholder images. Replace with real photos in `public/products/`.
3. **Partner logos** — `PartnerMarquee` shows text brand names. Replace with actual brand logo images.
4. **Inquiry file attachment** — `InquiryModal` has a file upload field (UI only). Wire it up to actually attach the file to the Resend email.

### Low Priority / Nice to Have

5. **Animation on scroll** — Consider Intersection Observer-based fade-in for sections (or `motion` library).
6. **SEO enhancements** — Add `og:image`, canonical tags, JSON-LD structured data, and `robots.txt` / `sitemap.xml`.

---

## Commands

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint
npm run lint
```
