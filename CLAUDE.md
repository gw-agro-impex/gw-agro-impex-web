# G&W Agro Impex — CLAUDE.md

Project context for Claude Code. Read this before making any changes.

---

## Project Overview

Production website for **G&W Agro Impex Pvt. Ltd.**, an agriculture machinery export company based in Amdabad (Shirur), Maharashtra, India. The site showcases products (tractors, rotavators, implements, etc.), services, and a contact form for export inquiries.

Built on the **Lovable** platform (AI-assisted frontend builder). The repo is deployed and served through Lovable's infrastructure.

---

## Tech Stack (exact versions)

| Package              | Version                    |
| -------------------- | -------------------------- |
| React                | 19.2.0                     |
| react-dom            | 19.2.0                     |
| TanStack Router      | 1.168.25                   |
| TanStack Start (SSR) | 1.167.50                   |
| TanStack Query       | 5.83.0                     |
| Vite                 | 8.0.16                     |
| Tailwind CSS         | 4.2.1                      |
| @tailwindcss/vite    | 4.2.1                      |
| lucide-react         | 0.575.0                    |
| TypeScript           | 5.8.3                      |
| clsx                 | 2.1.1                      |
| tailwind-merge       | 3.5.0                      |
| shadcn/ui (Radix)    | various (see package.json) |
| react-hook-form      | 7.71.2                     |
| zod                  | 3.24.2                     |
| Nitro (server)       | 3.0.260603-beta            |

---

## Architecture

### Routing

- **TanStack Router v1** with **file-based routing** — routes are in `src/routes/`
- `__root.tsx` is the root layout (Navbar + Footer + WhatsApp button wrapped around all pages)
- `routeTree.gen.ts` is **auto-generated** by `@tanstack/router-plugin` — never edit it manually
- `router.tsx` bootstraps the router instance
- `start.ts` / `server.ts` are TanStack Start SSR entry points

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
- `button`, `input`, `textarea`, `select` have explicit `font-family: var(--font-body)` in `@layer base` to override browser defaults

### Design Tokens (src/styles.css)

```
--color-primary:    #2E7D32  (dark green — CTAs, active states)
--color-accent:     #F9A825  (amber — labels, highlights)
--color-dark:       #1C1C1C  (near-black — hero overlays)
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
    __root.tsx          Root layout — Navbar, Footer, WhatsApp button, error boundary
    index.tsx           Home page (hero video, about, categories, featured products, testimonials)
    services.tsx        Services page (service cards, tabbed gallery, feature section)
    products.tsx        Products listing with sidebar filter + mobile drawer
    products.$slug.tsx  Product detail page (dynamic route)
    contact.tsx         Contact page (info cards, location placeholder, contact form)
  components/
    Navbar.tsx          Sticky header — desktop nav + hamburger mobile menu with Get a Quote CTA
    Footer.tsx          4-column grid footer, stacks on mobile
    CTABanner.tsx       Full-width CTA strip used on Services page
    PartnerMarquee.tsx  Auto-scrolling brand strip (CSS animation, not JS)
    ProductCard.tsx     Reusable product card with image, category, inquiry link
    ServiceCard.tsx     Service card with image + icon badge
    StatsTicker.tsx     4-stat dark section (500+ products, 1000+ clients, etc.)
    WhatsAppButton.tsx  Floating WhatsApp CTA (bottom-right, label hidden on mobile)
    UtilityBar.tsx      (reserved — not yet used on pages)
    ui/                 Full shadcn/ui component library (not yet wired into pages)
  lib/
    products.ts         Product catalog — 12 products, 6 categories, getProduct(slug)
    utils.ts            cn() helper
    error-capture.ts    Lovable platform error capture
    error-page.ts       Lovable platform error page helper
    lovable-error-reporting.ts  Lovable telemetry
  assets/
    gw-logo.asset.json  Logo asset — contains Lovable CDN URL (/__l5e/assets-v1/...)
    gw-logo.jpeg        Local logo file (use this in production outside Lovable)
  styles.css            Tailwind v4 config + global base styles + marquee keyframe
  routeTree.gen.ts      Auto-generated — DO NOT EDIT
```

---

## Key Decisions & Constraints

### Logo 404 outside Lovable

`gw-logo.asset.json` contains a `/__l5e/assets-v1/...` CDN path that only resolves inside Lovable's server environment. Outside it, the logo 404s. Fix: replace `logo.url` with a direct import of `gw-logo.jpeg` when deploying outside Lovable.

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

`--color-input` is never defined in styles.css. Use `border-border` instead. The error boundary button was fixed from `border-input` → `border-border`.

### Responsive breakpoint pattern used throughout

```
text-4xl sm:text-5xl md:text-6xl     (page hero h1s)
text-3xl sm:text-5xl md:text-7xl     (home hero h1 — longer text)
grid-cols-1 sm:grid-cols-2 md:grid-cols-3   (3-column grids)
grid-cols-1 sm:grid-cols-2 lg:grid-cols-4   (4-column grids)
```

---

## What Can Be Improved

### High Priority

1. **Real contact form backend** — Currently `onSubmit` just sets `submitted: true` with no email/API call. Wire up a serverless function (Resend, EmailJS, or Formspree) to actually send inquiries.
2. **Real logo URL** — Replace `gw-logo.asset.json` CDN reference with a direct bundled asset import so logo works everywhere, not just on Lovable.
3. **Replace placeholder images** — All `unsplash.com` images are placeholders. Replace with actual product photos, team photos, and location images.
4. **Replace placeholder data** — `src/lib/products.ts` has 12 placeholder products with unsplash images. Needs real product catalog with real specs and photos.

### Medium Priority

5. **SEO — Open Graph tags** — `__root.tsx` head only has basic `<meta charset>` and fonts. Add `og:title`, `og:description`, `og:image` per page.
6. **Google Maps embed** — The Location section in contact.tsx shows a static icon placeholder. Replace with an actual Google Maps iframe or @react-google-maps/api embed.
7. **WhatsApp number** — `WhatsAppButton.tsx` likely has a placeholder number. Update to the real business WhatsApp.
8. **Product slug pages** — `products.$slug.tsx` exists but product data is placeholder. Ensure all 12 slugs in `products.ts` resolve correctly and content is real.
9. **Inquiry form on product detail** — Product detail page has a "Send Inquiry" button linking to `/contact`. A better UX would be an inline inquiry form pre-filled with the product name.

### Low Priority / Nice to Have

10. **shadcn/ui components** — The full shadcn library (`src/components/ui/`) is installed but unused on actual pages. Can replace the hand-rolled contact form inputs with `<Input>`, `<Textarea>`, `<Button>` from shadcn for consistency.
11. **Partner logos** — `PartnerMarquee` shows text brand names. Replace with actual brand logo images for a more professional look.
12. **Animation on scroll** — Consider adding Intersection Observer-based fade-in for section entries (or use a library like `motion`).
13. **404 page** — No custom 404 route. Add `src/routes/$.tsx` with a branded not-found page.
14. **Product category images** — `productCategories` in `index.tsx` are hardcoded with unsplash URLs. Should derive from `src/lib/products.ts` and use real category images.

---

## Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint
npm run lint

# Format
npm run format
```

Dev server runs at `http://localhost:3000` (TanStack Start default).

---

## Lovable Platform Notes

- The project was scaffolded on [Lovable](https://lovable.dev) — an AI frontend builder
- `@lovable.dev/vite-tanstack-config` handles Vite config (imported in `vite.config.ts`)
- `src/lib/error-capture.ts`, `error-page.ts`, `lovable-error-reporting.ts` are Lovable platform internals — do not delete or modify them
- Asset URLs like `/__l5e/assets-v1/...` only resolve on Lovable's CDN — not in local dev or external deploys
