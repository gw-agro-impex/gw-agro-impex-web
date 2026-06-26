# SEO Optimization Plan — G&W Agro Impex

Audited: 2026-06-25

---

## Current State

### What's Already Working
- **SSR (TanStack Start)** — Google gets full rendered HTML on first request
- **Per-page titles** — each route has its own `head()` with a unique title
- **Product detail dynamic meta** — title/description use actual product data from `loaderData`
- **`lang="en"`** on `<html>` element
- **SVG favicon** at `/favicon.svg`

### Gaps Found

| Gap | Location | Impact |
|---|---|---|
| No `og:image` on any page | All routes | Social shares show no image |
| No `og:url` / canonical tag | All routes | Google may index duplicate URLs |
| Twitter meta incomplete | `__root.tsx` | Only `twitter:card` set, no title/description |
| No `robots.txt` | `public/` | Google gets no crawl instructions |
| No `sitemap.xml` | `public/` | Google doesn't know 30+ product pages exist |
| No JSON-LD structured data | All routes | No rich results in Google |
| Home page title same as root default | `index.tsx` | Wasted keyword opportunity |
| Product images missing descriptive `alt` text | All product images | Google Images can't index; accessibility issue |
| No image `width`/`height` attributes | All `<img>` tags | Causes layout shift, hurts Core Web Vitals |
| No internal linking between products | `products.$slug.tsx` | PageRank doesn't flow between product pages |

---

## Improvement Plan

### Phase 1 — Technical Foundation
*Highest priority. Quick to implement.*

1. **`public/robots.txt`** — Allow all crawlers, point to sitemap URL
2. **`public/sitemap.xml`** — List `/`, `/products`, `/contact`, and every `/products/{slug}` (all 30+ product URLs)
3. **Canonical `<link>` tag** — Add to every route's `head()` so Google knows the authoritative URL
4. **Fix home page title** — Keyword-rich, distinct from root default
   - Example: `"Export Tractors, Excavators & Agriculture Machinery — G&W Agro Impex"`

### Phase 2 — Social Sharing
*Medium priority. Affects how links appear on WhatsApp, LinkedIn, Twitter.*

5. **`og:image`** — Product pages use product image; other pages use a brand banner
6. **`og:url`** — Set per-page canonical URL in OG tags
7. **Complete Twitter card** — Add `twitter:title` and `twitter:description` alongside existing `twitter:card`

### Phase 3 — Structured Data / JSON-LD
*High SEO value. Enables rich results in Google search.*

8. **Organization + LocalBusiness schema** in `__root.tsx`
   - Company name, address (Amdabad, Shirur, Maharashtra), phone, email
   - Enables Google Knowledge Panel
9. **Product schema** on `products.$slug.tsx`
   - Fields: name, description, image, category
   - Enables rich product cards in Google results
10. **BreadcrumbList schema** on `/products` and `/products/:slug`
    - Shows navigation path directly in Google results
11. **WebSite schema** in `__root.tsx`
    - Enables sitelinks search box in Google

### Phase 4 — Content Quality
*Ongoing. Improves ranking signals and Core Web Vitals.*

12. **Descriptive `alt` text** on all product images
    - Format: `"{Product Name} {Category} for export"` e.g. `"CAT 323D3 Excavator for export"`
13. **Image `width`/`height` attributes** — prevents Cumulative Layout Shift (CLS)
14. **Review all page descriptions** — 140–160 characters, include target keywords
15. **Related products section** on product detail page — internal links spread authority

---

## Recommended Implementation Order

```
Phase 1 → Phase 3 → Phase 2 → Phase 4
```

Phase 3 ranked above Phase 2 because structured data directly affects Google rich results —
critical for an export business where buyers search for specific machinery models.

---

## Files to Create / Modify

| File | Action | Phase |
|---|---|---|
| `public/robots.txt` | Create | 1 |
| `public/sitemap.xml` | Create | 1 |
| `src/routes/__root.tsx` | Add Organization + WebSite JSON-LD | 3 |
| `src/routes/index.tsx` | Fix title, add canonical, og:url, og:image | 1 + 2 |
| `src/routes/products.tsx` | Add canonical, og:url, BreadcrumbList JSON-LD | 1 + 3 |
| `src/routes/products.$slug.tsx` | Add canonical, og:image, og:url, Product JSON-LD, BreadcrumbList | 1 + 2 + 3 |
| `src/routes/contact.tsx` | Add canonical, og:url, og:image | 1 + 2 |
| All product `<img>` tags | Add descriptive alt, width, height | 4 |
| `products.$slug.tsx` | Add related products section | 4 |

---

## Progress Tracker

- [ ] Phase 1 — Technical Foundation
  - [ ] `robots.txt`
  - [ ] `sitemap.xml`
  - [ ] Canonical tags on all routes
  - [ ] Fix home page title
- [ ] Phase 2 — Social Sharing
  - [ ] `og:image` on all routes
  - [ ] `og:url` on all routes
  - [ ] Complete Twitter card meta
- [ ] Phase 3 — Structured Data
  - [ ] Organization + LocalBusiness JSON-LD
  - [ ] Product JSON-LD on product detail
  - [ ] BreadcrumbList on products + product detail
  - [ ] WebSite JSON-LD
- [ ] Phase 4 — Content Quality
  - [ ] Descriptive alt text on all product images
  - [ ] Image width/height attributes
  - [ ] Page description review
  - [ ] Related products internal linking
