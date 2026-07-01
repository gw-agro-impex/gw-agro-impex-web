# SEO Optimization Plan — G&W Agro Impex

Audited: 2026-06-26 (Next.js 15 App Router codebase)

---

## Current State

### What's Already Working

- **Full SSR** — Next.js renders complete HTML; Google gets page content on first request
- **`lang="en"`** on `<html>` element (set in `src/app/layout.tsx`)
- **Title template** — `"%s — G&W Agro Impex"` applied globally via root metadata
- **Per-page titles** — every route has a unique `export const metadata` with title + description
- **Dynamic product metadata** — `generateMetadata()` in `[slug]/page.tsx` uses real product data
- **SVG favicon** at `/favicon.svg`
- **Font preconnect** — `preconnect` links for Google Fonts in layout `<head>`
- **Semantic heading hierarchy** — correct h1→h2→h3 structure across most pages
- **Related products section** — already present in `ProductDetailContent.tsx`

### Gaps Found

| Gap | Location | Impact |
|---|---|---|
| No `metadataBase` | `src/app/layout.tsx` | OG/Twitter URLs resolve incorrectly; canonical breaks |
| No `robots.txt` | `public/` | Crawlers get no instructions; sitemap not referenced |
| No `sitemap.xml` | Missing entirely | 30+ product URLs unknown to Google |
| No JSON-LD on any page | All routes | Zero rich results (products, business, breadcrumbs) |
| No `og:image` | All routes | Social shares (WhatsApp, LinkedIn) show blank preview |
| Incomplete OpenGraph | All routes | Missing `url`, `locale`, `images` on every page |
| No Twitter card image | `layout.tsx` | Twitter/X shares have no image |
| Empty alt text on hero images | HomeContent, ProductsContent, ContactContent | Google Images can't index; accessibility failure |
| Slug case inconsistency | `src/lib/products.ts` (3 products) | URLs with capitals are non-standard |
| Sparse product descriptions | `src/lib/products.ts` | Many products have only `shortDesc`; no depth to rank on |
| Duplicate `shortDesc` copy | `src/lib/products.ts` | "Powerful X designed for heavy-duty applications" repeated across 10+ products |
| No `metadataBase` | `layout.tsx` | Relative OG image paths become invalid absolute URLs |
| Product page title weak | `products/page.tsx` | "Our Products" has no keywords |
| Category filter has no URL state | `ProductsContent.tsx` | Can't share/bookmark filtered views; Google sees one page |

---

## Improvement Plan

### Phase 1 — Technical Foundation
*Do first. All other SEO work depends on these being in place.*

1. **`public/robots.txt`** — Allow all crawlers, disallow `/api/`, reference sitemap
2. **`src/app/sitemap.ts`** — Next.js App Router built-in; generates `/sitemap.xml` with all routes and every `/products/{slug}` (30+ URLs)
3. **`metadataBase`** — Add `metadataBase: new URL("https://gwagroimpex.com")` to root `layout.tsx` metadata so all relative OG/Twitter image paths resolve correctly
4. **`robots` directive** — Add `robots: { index: true, follow: true }` to root metadata
5. **Create `public/og-image.jpg`** (1200×630px) — brand banner used as the default OG image across all social shares
6. **Fix home page OG** — Add `openGraph.images`, `openGraph.url`, `openGraph.locale` to `src/app/page.tsx`
7. **Fix products page title** — Change from "Our Products" to keyword-rich alternative
8. **Fix hero image alt text** — Three pages have empty `alt=""` on content images

### Phase 2 — Structured Data (JSON-LD)
*High SEO value. Enables rich results. Do before social sharing — directly affects Google ranking.*

9. **Organization schema** — Add to `src/app/layout.tsx` (applies to every page)
   - Company name, URL, logo, address (Amdabad, Shirur, Maharashtra), phone, email, area served
   - Enables Google Knowledge Panel
10. **Product schema** — Add to `src/components/ProductDetailContent.tsx`
    - Fields: name, description, image, brand, offers (availability + currency), category
    - Enables product cards in Google results
11. **BreadcrumbList schema** — Add to `src/app/products/[slug]/page.tsx`
    - Home → Products → [Product Name]
    - Displays navigation path in Google SERPs
12. **LocalBusiness schema** — Add to `src/app/contact/page.tsx`
    - Address, phone, email, geo coordinates (already in the Maps embed: `18.839812, 74.272280`)
    - Improves local and Maps search visibility
13. **WebSite schema** — Add to `src/app/layout.tsx` alongside Organization
    - Enables sitelinks search box in Google

### Phase 3 — Social Sharing
*Medium priority. Affects appearance of links on WhatsApp, LinkedIn, email.*

14. **OG image per page** — Product pages use product image; others use `/og-image.jpg`
15. **`og:url` per page** — Full canonical URL in OpenGraph for every route
16. **Twitter card** — Add `twitter.title`, `twitter.description`, `twitter.images` to all `metadata` exports
17. **Apple touch icon** — Add `apple-touch-icon.png` to `public/` and reference in layout

### Phase 4 — Content & URL Quality
*Ongoing. Improves ranking signals and Core Web Vitals.*

18. **Fix slug case** — 3 products have capitals in slugs (`Hyundai-hx35-az`, `Hitachi-zx-70`, `Komatsu-pc-71`) → lowercase
19. **Expand product descriptions** — ~15 products have only `shortDesc`. Add `description` field with 80–150 words each
20. **Remove duplicate copy** — "Powerful X designed for heavy-duty applications" repeated across 10+ products. Write unique `shortDesc` for each
21. **Category filter URL state** — When user clicks a category in `ProductsContent.tsx`, push `?category=X` to the URL via `router.push()`. Allows Google to index filtered views; allows users to share links
22. **Image alt text review** — Descriptive alt on all product images: `"{Product Name} — {Category} | G&W Agro Impex"`
23. **Next.js `<Image>` for product images** — Replace `<img>` with Next.js `<Image>` for automatic WebP conversion, lazy loading, responsive sizing. Reduces image payload and improves Core Web Vitals

---

## Recommended Implementation Order

```
Phase 1 → Phase 2 → Phase 3 → Phase 4
```

Phase 2 (structured data) ranked above Phase 3 (social) because JSON-LD directly affects Google rich results — critical for an export business where buyers search specific machinery models.

---

## Files to Create / Modify

| File | Action | Phase |
|---|---|---|
| `public/robots.txt` | Create | 1 |
| `src/app/sitemap.ts` | Create (Next.js built-in sitemap) | 1 |
| `public/og-image.jpg` | Create (1200×630 brand banner) | 1 |
| `src/app/layout.tsx` | Add `metadataBase`, `robots`, `openGraph.images`, `twitter.images`, Organization JSON-LD, WebSite JSON-LD | 1 + 2 |
| `src/app/page.tsx` | Add `openGraph.url`, `openGraph.images`, `openGraph.locale`, `twitter.*` | 1 + 3 |
| `src/app/products/page.tsx` | Fix title (keyword-rich), add `openGraph.*`, `twitter.*` | 1 + 3 |
| `src/app/products/[slug]/page.tsx` | Add `openGraph.images` (product image), `openGraph.url`, BreadcrumbList JSON-LD | 2 + 3 |
| `src/app/contact/page.tsx` | Add LocalBusiness JSON-LD, `openGraph.*`, `twitter.*` | 2 + 3 |
| `src/app/not-found.tsx` | Add `robots: { index: false }` metadata | 1 |
| `src/components/ProductDetailContent.tsx` | Add Product JSON-LD `<script>` tag, fix breadcrumb to `<nav>`, improve image alt | 2 + 4 |
| `src/components/HomeContent.tsx` | Fix empty alt on CTA banner image | 1 |
| `src/components/ProductsContent.tsx` | Fix empty alt on hero image, add category to URL query params | 1 + 4 |
| `src/components/ContactContent.tsx` | Fix empty alt on hero image | 1 |
| `src/lib/products.ts` | Fix 3 slug cases, add `description` to sparse products, fix duplicate `shortDesc` | 4 |

---

## Detail: JSON-LD Schemas

### Organization + WebSite (in `src/app/layout.tsx`)

```tsx
// Add inside <body> before </body>
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://gwagroimpex.com/#organization",
          "name": "G&W Agro Impex Pvt. Ltd.",
          "url": "https://gwagroimpex.com",
          "logo": "https://gwagroimpex.com/og-image.jpg",
          "description": "Agriculture machinery and equipment export company — tractors, excavators, backhoe loaders, and more.",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Amdabad Phata, Amdabad (Shirur)",
            "addressLocality": "Shirur",
            "addressRegion": "Maharashtra",
            "postalCode": "412210",
            "addressCountry": "IN"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "telephone": "+91-9172521536",
            "email": "exports@gwagroimpex.com"
          },
          "areaServed": "Worldwide",
          "knowsAbout": ["Tractors", "Excavators", "Backhoe Loaders", "Skid Steer Loaders", "Agriculture Machinery Export"]
        },
        {
          "@type": "WebSite",
          "@id": "https://gwagroimpex.com/#website",
          "url": "https://gwagroimpex.com",
          "name": "G&W Agro Impex",
          "publisher": { "@id": "https://gwagroimpex.com/#organization" }
        }
      ]
    }),
  }}
/>
```

### Product schema (in `src/components/ProductDetailContent.tsx`)

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": product.fullTitle,
      "description": product.description ?? product.shortDesc,
      "image": `https://gwagroimpex.com${product.image}`,
      "url": `https://gwagroimpex.com/products/${product.slug}`,
      "brand": {
        "@type": "Brand",
        "name": "G&W Agro Impex"
      },
      "category": product.category,
      "offers": {
        "@type": "Offer",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "USD",
        "seller": { "@id": "https://gwagroimpex.com/#organization" }
      }
    }),
  }}
/>
```

### BreadcrumbList (in `src/app/products/[slug]/page.tsx`, passed to `ProductDetailContent`)

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://gwagroimpex.com/" },
        { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://gwagroimpex.com/products" },
        { "@type": "ListItem", "position": 3, "name": product.name, "item": `https://gwagroimpex.com/products/${product.slug}` }
      ]
    }),
  }}
/>
```

### LocalBusiness (in `src/app/contact/page.tsx`)

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "G&W Agro Impex Pvt. Ltd.",
      "image": "https://gwagroimpex.com/og-image.jpg",
      "url": "https://gwagroimpex.com",
      "telephone": "+91-9172521536",
      "email": "admin@gwagroimpex.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Amdabad Phata",
        "addressLocality": "Shirur",
        "addressRegion": "Maharashtra",
        "postalCode": "412210",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "18.839812",
        "longitude": "74.272280"
      }
    }),
  }}
/>
```

---

## Detail: `src/app/sitemap.ts`

Next.js App Router generates `/sitemap.xml` automatically from this file — no static XML needed.

```ts
import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

const BASE = "https://gwagroimpex.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const productUrls: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${BASE}/products/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    { url: BASE, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/products`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contact`, changeFrequency: "monthly", priority: 0.7 },
    ...productUrls,
  ];
}
```

---

## Detail: `public/robots.txt`

```
User-agent: *
Allow: /

Disallow: /api/

Sitemap: https://gwagroimpex.com/sitemap.xml
```

---

## Detail: Root Metadata (`src/app/layout.tsx`)

```ts
export const metadata: Metadata = {
  metadataBase: new URL("https://gwagroimpex.com"),
  title: {
    template: "%s — G&W Agro Impex",
    default: "G&W Agro Impex — Agriculture Machinery Export Worldwide",
  },
  description: "G&W Agro Impex Pvt. Ltd. exports premium tractors, excavators, backhoe loaders, skid steers, and farm equipment worldwide from Maharashtra, India.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "G&W Agro Impex",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
};
```

---

## Detail: Slug Fix (3 products in `src/lib/products.ts`)

The following slugs have uppercase letters — change to lowercase. **Update image filenames in `public/products/` to match.**

| Current slug | Correct slug |
|---|---|
| `Hyundai-hx35-az` | `hyundai-hx35-az` |
| `Hitachi-zx-70` | `hitachi-zx-70` |
| `Komatsu-pc-71` | `komatsu-pc-71` |

---

## Detail: Hero Image Alt Text Fixes

| File | Line | Current | Fix |
|---|---|---|---|
| `src/components/HomeContent.tsx` | CTA banner `<img>` | `alt=""` | `alt="Agriculture machinery ready for export"` |
| `src/components/ProductsContent.tsx` | Hero `<img>` | `alt=""` | `alt="G&W Agro Impex products — tractors, excavators, and farm equipment"` |
| `src/components/ContactContent.tsx` | Hero `<img>` | `alt=""` | `alt="G&W Agro Impex office and contact information"` |

---

## Post-Launch Checklist

After deploying all SEO changes:

- [ ] Submit `https://gwagroimpex.com/sitemap.xml` to Google Search Console
- [ ] Verify site ownership in Google Search Console (add verification meta tag to `layout.tsx`)
- [ ] Test structured data with [Google's Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Validate OG tags with [OpenGraph.xyz](https://www.opengraph.xyz/) or Facebook Debugger
- [ ] Check Core Web Vitals in Search Console → Experience tab
- [ ] Monitor first crawl report for coverage issues

---

## Progress Tracker

### Phase 1 — Technical Foundation
- [x] `public/robots.txt`
- [x] `src/app/sitemap.ts` — includes `/`, `/about`, `/products`, `/contact`, all product slugs
- [x] `public/og-image.jpg` (1200×630)
- [x] `metadataBase` + `robots` in `layout.tsx`
- [x] Fix home page OG tags (`page.tsx`)
- [x] Fix products page title + OG tags (`products/page.tsx`)
- [x] `robots: { index: false }` on `not-found.tsx`
- [x] Fix 3 empty image alt attributes (HomeContent, ProductsContent, ContactContent)

### Phase 2 — Structured Data
- [x] Organization + WebSite JSON-LD in `layout.tsx`
- [x] Product JSON-LD in `products/[slug]/page.tsx` (server component, renders into initial HTML)
- [x] BreadcrumbList JSON-LD in `products/[slug]/page.tsx`
- [x] LocalBusiness JSON-LD in `contact/page.tsx`

### Phase 3 — Social Sharing
- [x] OG image, url, locale on every `page.tsx`
- [x] Twitter image on every `page.tsx`
- [x] `public/apple-touch-icon.png` + icon reference in `layout.tsx`

### Phase 4 — Content & URL Quality
- [x] Fix slug case on 3 products (`hyundai-hx35-az`, `hitachi-zx-70`, `komatsu-pc-71`)
- [ ] Add `description` field to ~15 sparse products
- [ ] Rewrite duplicate `shortDesc` copy on 10+ products
- [x] Category + brand + HP range filters write to URL query params — uses `useSearchParams` + `router.push`; `Suspense` boundary in `products/page.tsx`
- [x] Product image alt text — `"{Name} — {Category} for export"` on all cards and detail page
- [x] Replace `<img>` with Next.js `<Image>` in ProductCard + ProductDetailContent (auto WebP, lazy-load, responsive srcset, `priority` on LCP image)

### New Pages Added (post-initial audit)
- [x] `/about` page — `src/app/about/page.tsx` with full metadata + OG/Twitter tags; added to sitemap
