---
description: Full onboarding overview of the G&W Agro Impex codebase — architecture, design system, routing, email, product catalog, and common tasks. Run this first before working on any feature.
argument-hint: "[topic: design | routing | email | products | all]"
allowed-tools: ["Read", "Bash"]
---

# G&W Agro Impex — Project Overview

**Arguments:** "$ARGUMENTS"

If the user passed a specific topic (design, routing, email, products), focus on that section. Otherwise give the full overview.

---

## What This Project Is

**G&W Agro Impex Pvt. Ltd.** — an agriculture machinery export company in Amdabad (Shirur), Maharashtra, India. The website is a marketing + inquiry site that:
- Showcases a product catalog (tractors, excavators, backhoes, skid steers, generators, etc.)
- Lets buyers send product inquiries (two-step modal) and general contact messages
- Sends inquiry emails to `exports@gwagroimpex.com` via Resend

**Stack:** Next.js 15 App Router + React 19 + Tailwind CSS v4  
**Deployed on:** Vercel (free tier, full SSR)  
**Local dev:** `npm run dev` → `http://localhost:3000`

---

## File Structure — Where Everything Lives

```
src/
├── app/                           # Next.js App Router root (inside src/)
│   ├── layout.tsx                 # Root layout: Navbar + Footer + WhatsApp + fonts + metadata
│   ├── page.tsx                   # / — Home (renders HomeContent)
│   ├── globals.css                # Tailwind v4 config + design tokens + global styles
│   ├── not-found.tsx              # 404 page
│   ├── error.tsx                  # Error boundary (client component)
│   ├── products/
│   │   ├── page.tsx               # /products — renders ProductsContent
│   │   └── [slug]/
│   │       └── page.tsx           # /products/:slug — generateMetadata + ProductDetailContent
│   ├── contact/
│   │   └── page.tsx               # /contact — renders ContactContent
│   └── api/
│       └── inquiries/
│           ├── product/route.ts   # POST /api/inquiries/product
│           └── contact/route.ts   # POST /api/inquiries/contact
│
├── components/
│   ├── Navbar.tsx                 # Sticky header — desktop nav + mobile hamburger
│   ├── Footer.tsx                 # 4-col footer: brand, explore, categories, contact
│   ├── HomeContent.tsx            # Home page sections (hero, about, categories, testimonials)
│   ├── ProductsContent.tsx        # Products listing — sidebar filter + grid (client component)
│   ├── ProductDetailContent.tsx   # Product detail — specs, variants, related products
│   ├── ContactContent.tsx         # Contact form + Google Maps embed
│   ├── ProductCard.tsx            # Reusable card: image + name + inquiry button
│   ├── InquiryModal.tsx           # 2-step inquiry modal: order details → contact info → success
│   ├── StatsTicker.tsx            # 4-stat dark band
│   ├── PartnerMarquee.tsx         # Auto-scrolling brand names strip (CSS animation)
│   └── WhatsAppButton.tsx         # Fixed bottom-right circle, tooltip on hover
│
├── lib/
│   ├── products.ts                # Product catalog: types, 30+ products, categories, getProduct()
│   ├── email-server.ts            # Zod schemas + send functions + HTML email templates
│   └── utils.ts                   # cn() helper (clsx + tailwind-merge)
│
└── assets/
    └── gw-logo.jpeg               # Logo — used with next/image

public/
├── products/                      # Product images: {slug}.jpg, category-*.jpg, placeholder.svg
├── favicon.svg
├── hero-video.mp4                 # Home hero background video
├── about-image-v2.png
├── get-in-touch.jpg               # CTA banner background
├── products-hero.jpg
├── contact-us-bg.jpg
└── review-1/2/3.jpg               # Testimonial card backgrounds
```

---

## Design System Quick Reference

### Colors (use Tailwind tokens, never raw hex)
| Purpose | Class |
|---|---|
| Primary CTA, icons, links | `text-primary` / `bg-primary` (#2E7D32 green) |
| Section eyebrows, highlights | `text-accent` / `bg-accent` (#F9A825 amber) |
| Dark hero overlays, dark buttons | `bg-dark` / `text-dark` (#1C1C1C) |
| Alternate section backgrounds | `bg-muted` (#F9F9F9) |
| All borders | `border-border` (#e5e5e5) |
| WhatsApp button | `bg-whatsapp` (#25D366) |

### Fonts
- `font-heading` → Space Grotesk — **every h1–h4 must have this**
- `font-sans` / `font-body` → DM Sans — default body font

### Tailwind v4 Rule — No Dynamic Classes
```tsx
// ❌ Breaks at build — Tailwind can't statically detect it
`bg-${color}-500`

// ✅ Write full class names
condition ? "bg-primary" : "bg-muted"
```

### Standard Button Variants
```tsx
// Green CTA (navigation, primary actions)
"bg-primary text-white font-semibold px-7 py-3.5 rounded-md hover:bg-primary/90 transition-all"

// Dark submit (form submissions, modal submits)
"bg-dark text-white font-semibold py-4 rounded-xl hover:bg-dark/85 transition-all"
```

---

## Routing — How Pages Work

Next.js App Router. Route files map directly to URLs:

| File | URL |
|---|---|
| `src/app/page.tsx` | `/` |
| `src/app/products/page.tsx` | `/products` |
| `src/app/products/[slug]/page.tsx` | `/products/cat-323d3`, `/products/jd-5130m`, etc. |
| `src/app/contact/page.tsx` | `/contact` |

### Server vs Client Component Split

`export const metadata` and `"use client"` cannot be in the same file. Every interactive page uses a two-file pattern:

```
src/app/contact/page.tsx            ← Server: exports metadata, renders <ContactContent />
src/components/ContactContent.tsx   ← "use client": all useState, event handlers, fetch calls
```

**Adding a new page:**
1. Create `src/app/my-page/page.tsx` — export `metadata` + render a content component
2. Create `src/components/MyPageContent.tsx` with `"use client"` if it needs interactivity
3. No route registration needed — Next.js auto-discovers it

### Path Alias
`@/*` → `src/*`. Always use it in `src/app/` imports:
```tsx
import { Navbar } from "@/components/Navbar";
import { getProduct } from "@/lib/products";
```

---

## Product Catalog — How Products Work

Everything is in `src/lib/products.ts`.

**Adding a product:**
1. Add a `Product` object to the `products` array
2. Name the `slug` in `kebab-case`
3. Place the image at `public/products/{slug}.jpg`
4. The product detail page at `/products/{slug}` works automatically

**Adding a category:**
1. Add to `Category` union type
2. Add to `categories` array
3. Add to `sortedProducts` sort order
4. Optionally: add `public/products/category-{name}.jpg` + register in `CATEGORY_IMAGES` in `src/components/HomeContent.tsx`

**Product fields:**
- Required: `slug`, `name`, `fullTitle`, `category`, `image`, `shortDesc`
- Optional: `model`, `description`, `idealFor`, `features[]`, `specifications{}`, `subModels[]`
- The detail page adapts — sections only render if the data is present

---

## Email Service — How Inquiries Are Sent

Two flows, both go to `exports@gwagroimpex.com`:

**Product inquiry** (from `InquiryModal.tsx`):
- User fills: quantity, unit, delivery country, remarks, optional file
- Step 2: name, company, email, phone
- `fetch('/api/inquiries/product', { method: 'POST' })` → `src/app/api/inquiries/product/route.ts` → Resend

**Contact form** (from `ContactContent.tsx`):
- Fields: name, company, email, phone, reason (dropdown), message
- `fetch('/api/inquiries/contact', { method: 'POST' })` → `src/app/api/inquiries/contact/route.ts` → Resend

**Environment variable required:**
```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
```
- Local: add to `.env` (already gitignored)
- Production: add in Vercel environment variable settings
- Domain `gwagroimpex.com` must be verified in Resend dashboard for the `from` address to work

**Email templates** are pure HTML strings in `src/lib/email-server.ts`. Reuse the `base()`, `row()`, and `sectionHeading()` helpers for new email types.

---

## Common Tasks

### Run locally
```bash
npm run dev       # starts at http://localhost:3000
npm run build     # production build
npm run lint      # ESLint
```

### Add a product image
Drop `public/products/{slug}.jpg` — no import needed, served directly at `/products/{slug}.jpg`.

### Change the WhatsApp number
Edit the `href` in `src/components/WhatsAppButton.tsx` and the WhatsApp link in `src/components/ProductDetailContent.tsx`.

### Change the contact email destination
Edit the `TO` constant at the top of `src/lib/email-server.ts`.

### Change business info (phone, address)
- Footer: `src/components/Footer.tsx` (contact column)
- Contact page: `src/components/ContactContent.tsx` (info cards)
- Email templates: `src/lib/email-server.ts` (footer)

### Update Google Maps location
In `src/components/ContactContent.tsx`, edit the `src` on the `<iframe>`:
```tsx
src="https://maps.google.com/maps?q=LAT,LNG&z=15&output=embed"
```
Current coords: `18.839812, 74.272280` (Amdabad, Shirur)

### Add a new route to Navbar / Footer
- Navbar: edit the `links` array in `src/components/Navbar.tsx`
- Footer: edit the Explore column in `src/components/Footer.tsx`

---

## Agents Available

| Agent | When to use |
|---|---|
| `design-guardian` | After any UI/visual change — checks design token usage, fonts, responsive patterns, Tailwind v4 rules |
| `engineering` | After logic changes — checks routing patterns, API routes, hydration safety, TypeScript, email service |

---

## Known Decisions & Their Reasons

| Decision | Why |
|---|---|
| `src/app/` not root `app/` | Keeps root directory clean; Next.js supports `src/` convention natively |
| `@/*` alias maps to `src/*` | Avoids fragile `../../` relative paths in `src/app/` files |
| No `tailwind.config.ts` | Tailwind v4 uses `@theme` blocks in CSS — config file would conflict |
| `suppressHydrationWarning` on `<head>` | Browser code-locator extensions inject attributes that cause React hydration mismatch |
| `"use client"` on all interactive components | Next.js App Router defaults to Server Components — hooks and event handlers require client opt-in |
| Page split pattern (page.tsx + Content.tsx) | `export const metadata` and `"use client"` cannot coexist in one file |
| `<span>` instead of `<dt>`/`<dd>` in spec tables | `dt`/`dd` outside `<dl>` is invalid HTML — browser restructures DOM, breaking hydration |
| No `overflow-hidden` on home hero | The floating info card uses `-bottom-8` extending below the section — clipping breaks the layout |
| Resend via API routes | 3k free emails/month, great deliverability, works cleanly with Next.js Route Handlers |
| Logo uses `next/image` | Handles sizing, optimization, and static import interop automatically |
