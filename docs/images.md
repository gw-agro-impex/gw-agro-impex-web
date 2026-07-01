# Image Assets Guide — G&W Agro Impex

All images the site needs, where they live, and what to name them.

> **Stack note:** This is a Next.js 15 App Router project. All images in `public/` are served directly at the root URL — no build step needed. Drop the file in, it works.

---

## Logo

| File | Location | Used in |
|---|---|---|
| `logo.svg` | `public/logo.svg` | Navbar (`<img src="/logo.svg">`) + Footer (same, white via CSS filter) |

**Rules:**
- Used as a plain `<img>` tag — **do not use `next/image`** for this file (SVGs don't need optimisation)
- In the Footer (dark background), Tailwind classes `brightness-0 invert` make it render white
- The SVG has brand colors (`#2E7D32` green, `#F9A825` amber, `#1C1C1C` dark) applied directly to its path elements
- Do not move to `src/assets/` — that folder has been removed

---

## Social / SEO Images

| File | Location | Size | Used in |
|---|---|---|---|
| `og-image.jpg` | `public/og-image.jpg` | 1200 × 630 px | Default OG + Twitter card on all pages |
| `apple-touch-icon.png` | `public/apple-touch-icon.png` | 180 × 180 px | iOS home screen icon |
| `favicon.svg` | `public/favicon.svg` | Any (vector) | Browser tab icon |

---

## Page Hero / Background Images

| File | Location | Used in |
|---|---|---|
| `hero-video.mp4` | `public/hero-video.mp4` | Home page — full-screen background video |
| `hero-poster.jpg` | `public/hero-poster.jpg` | Home page — video poster (shown before video loads) |
| `about-image-v2.png` | `public/about-image-v2.png` | Home about section + About page hero |
| `products-hero.jpg` | `public/products-hero.jpg` | Products listing page hero |
| `contact-us-bg.jpg` | `public/contact-us-bg.jpg` | Contact page hero |
| `get-in-touch.jpg` | `public/get-in-touch.jpg` | Home page full-width CTA banner background |

---

## Testimonial Backgrounds

**Folder:** `public/`  
**Used in:** `HomeContent.tsx` — `testimonials` array

| Person | Filename |
|---|---|
| Pratik Jagdale | `review-1.jpg` |
| Navnath Thorath | `review-2.jpg` |
| D Shendkar | `review-3.jpg` |

---

## Brand Logos

**Folder:** `public/brands/`  
**Served at:** `/brands/{slug}.png`  
**Format:** PNG with transparent background (preferred) or white background  
**Recommended size:** 200 × 80 px (displayed at max-h-10, max-w-full inside a 144 × 80 container)

Used in: `HomeContent.tsx` — `BRAND_LOGOS` array on the home page "Trusted Manufacturers" section. Each card attempts to load `/brands/{slug}.png` and falls back to the brand name as text if the file is missing.

| Brand | Filename | Status |
|---|---|---|
| John Deere | `john-deere.png` | ⬜ Missing |
| Kubota | `kubota.png` | ⬜ Missing |
| Massey Ferguson | `massey-ferguson.png` | ⬜ Missing |
| New Holland | `new-holland.png` | ⬜ Missing |
| Mahindra | `mahindra.png` | ⬜ Missing |
| TAFE | `tafe.png` | ⬜ Missing |
| Solis | `solis.png` | ⬜ Missing |
| Yanmar | `yanmar.png` | ⬜ Missing |
| Deutz-Fahr | `deutz-fahr.png` | ⬜ Missing |
| Caterpillar | `caterpillar.png` | ⬜ Missing |
| JCB | `jcb.png` | ⬜ Missing |
| Hitachi | `hitachi.png` | ⬜ Missing |
| Komatsu | `komatsu.png` | ⬜ Missing |
| Volvo | `volvo.png` | ⬜ Missing |
| Hyundai | `hyundai.png` | ⬜ Missing |
| SANY | `sany.png` | ⬜ Missing |
| XCMG | `xcmg.png` | ⬜ Missing |
| Kobelco | `kobelco.png` | ⬜ Missing |
| Bobcat | `bobcat.png` | ⬜ Missing |
| Case | `case.png` | ⬜ Missing |
| Hamm | `hamm.png` | ⬜ Missing |
| Bull | `bull.png` | ⬜ Missing |

**How to add a logo:**
1. Create `public/brands/` folder if it doesn't exist
2. Name the file exactly as shown above (lowercase, hyphens, `.png`)
3. The site picks it up automatically — no code changes needed

---

## Product Images

**Folder:** `public/products/`  
**Served at:** `/products/{filename}`  
**Format:** `.jpg` or `.webp` (PNG works but is larger)  
**Recommended size:** 1200 × 900 px, 4:3 ratio — matches the card `aspect-[4/3]`

If a product image file is missing, the card and detail page automatically show `public/products/placeholder.svg` (via `onError` fallback — do not delete this file).

The `image` field in `src/lib/products.ts` contains the full path e.g. `/products/cat-323d3.jpg`. The slug and filename should match.

### Excavators

| Product | Slug / Filename |
|---|---|
| Caterpillar 323D3 Hydraulic Excavator | `cat-323d3.jpg` |
| Caterpillar 320GC | `cat-320gc.jpg` |

### Mini Excavators

| Product | Slug / Filename |
|---|---|
| Hyundai HX35AZ | `hyundai-hx35-az.jpg` |
| Hitachi ZX-70 | `hitachi-zx-70.jpg` |
| Komatsu PC-71 | `komatsu-pc-71.jpg` |

### Backhoe / Wheel Loader

| Product | Slug / Filename |
|---|---|
| JCB 3CX Pro | `jcb-3cx-pro.jpg` |
| JCB 3DX Plus / Super | `jcb-3dx-plus-super.jpg` |
| Caterpillar 424 4WD Backhoe | `cat-424-backhoe.jpg` |

### Tractors & Attachments

| Product | Slug / Filename |
|---|---|
| John Deere 5130M | `jd-5130m.jpg` |
| John Deere 5075E PowerTech | `jd-5075e.jpg` |
| John Deere 5405 | `jd-5405.jpg` |
| John Deere 5210 | `jd-5210.jpg` |
| Massey Ferguson MF 245 DI | `mf-245-di.jpg` |
| Massey Ferguson MF 241 DI | `mf-241-di.jpg` |
| Massey Ferguson MF 6028 | `mf-6028.jpg` |
| Kubota L4508 | `kubota-l4508.jpg` |
| New Holland WORKMASTER 105 | `nh-workmaster-105.jpg` |

### Skid Steer

| Product | Slug / Filename |
|---|---|
| Bobcat S450 | `bobcat-s450.jpg` |
| Bobcat S130 | `bobcat-s130.jpg` |

### Soil Compactors

| Product | Slug / Filename |
|---|---|
| Hamm 311 | `hamm-311.jpg` |
| Hamm HD99 | `hamm-hd99.jpg` |
| Hamm 311D | `hamm-311d.jpg` |

### Trucks

| Product | Slug / Filename |
|---|---|
| Caterpillar 777 | `cat-777.jpg` |
| Komatsu 785 | `komatsu-785.jpg` |
| Komatsu HD465-7R | `komatsu-hd465-7r.jpg` |

### Motor Graders

| Product | Slug / Filename |
|---|---|
| Caterpillar 120K | `cat-120k.jpg` |

### Generators / Engine

| Product | Slug / Filename |
|---|---|
| Caterpillar 3512B Generator | `cat-3512b-generator.jpg` |

---

## Home Page — Category Cards

**Folder:** `public/products/`  
**Recommended size:** 700 × 700 px (displayed at `aspect-[4/3]`, object-contain)

These are shown in the horizontal scroll category strip on the home page. If a category image is missing, the code falls back to the first product image in that category.

| Category | Filename |
|---|---|
| Tractors & Attachments | `category-tractors.jpg` |
| Excavators | `category-excavators.jpg` |
| Backhoe & Wheel Loaders | `category-backhoe.jpg` |

Other categories (Skid Steer, Soil Compactors, Trucks, Mini Excavators, Motor Graders, Generators) use the first available product image as fallback.

---

## Fallback / Placeholder

| File | Purpose |
|---|---|
| `public/products/placeholder.svg` | Auto-shown when any product image is missing (via `onError` in `ProductCard.tsx` and `ProductDetailContent.tsx`) |

**Do not delete this file.**

---

## Naming Rules

1. **All lowercase, hyphens only** — no spaces, underscores, or special characters
2. **Slug must match** — product image filename should match the product's `slug` in `src/lib/products.ts`
3. **Extension matches content** — don't rename a PNG to `.jpg`; use the real format
4. **Adding a new product:**
   - Add the product object to `src/lib/products.ts` with `image: "/products/{slug}.jpg"`
   - Drop the image file into `public/products/{slug}.jpg`
   - No other changes needed — the card, detail page, sitemap, and search all pick it up automatically
