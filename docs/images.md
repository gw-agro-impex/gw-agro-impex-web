# Image Assets Guide — G&W Agro Impex

All images the site needs, where they live, and what to name them.

---

## Logo

| File | Location | Used in |
|---|---|---|
| `gw-logo.jpeg` | `src/assets/gw-logo.jpeg` | Navbar — imported directly via Vite |

**Rule:** Logo stays in `src/assets/` as a Vite-managed asset. Do not move to `public/`. Vite adds a content hash at build time for cache busting.

---

## Product Images

**Folder:** `public/products/`  
**Served at:** `/products/{filename}` (no build step needed — drop file, it works)  
**Format:** `.jpg` or `.webp` recommended — `.png` also works  
**Recommended size:** 1200 × 900 px, 4:3 ratio (matches the card aspect ratio)

If a product image file is missing, the card automatically shows `placeholder.svg`.

### Excavators

| Product | Filename |
|---|---|
| Caterpillar 323D3 Hydraulic Excavator | `cat-323d3.jpg` |
| Caterpillar 320GC | `cat-320gc.jpg` |

### Backhoe / Wheel Loader

| Product | Filename |
|---|---|
| JCB 3CX Pro | `jcb-3cx-pro.jpg` |
| JCB 3DX Plus / Super | `jcb-3dx-plus-super.jpg` |
| Caterpillar 424 4WD Backhoe | `cat-424-backhoe.jpg` |

### Tractors & Attachments

| Product | Filename |
|---|---|
| John Deere 5130M | `jd-5130m.jpg` |
| John Deere 5075E PowerTech | `jd-5075e.jpg` |
| John Deere 5405 | `jd-5405.jpg` |
| John Deere 5210 | `jd-5210.jpg` |
| Massey Ferguson MF 245 DI | `mf-245-di.jpg` |
| Massey Ferguson MF 241 DI | `mf-241-di.jpg` |
| Massey Ferguson MF 6028 | `mf-6028.jpg` |
| Kubota MU4501 / MU5502 | `kubota-mu4501-mu5502.jpg` |
| New Holland WORKMASTER 105 | `nh-workmaster-105.jpg` |

### Skid Steer

| Product | Filename |
|---|---|
| Bobcat S450 | `bobcat-s450.jpg` |
| Bobcat S130 | `bobcat-s130.jpg` |

### Generators / Engine

| Product | Filename |
|---|---|
| Caterpillar 3512B Generator | `cat-3512b-generator.jpg` |

---

## Home Page — Category Cards

**Folder:** `public/products/`  
**Recommended size:** 700 × 700 px (displayed square, aspect-square)

| Category card | Filename |
|---|---|
| Tractors & Attachments | `category-tractors.jpg` |
| Excavators | `category-excavators.jpg` |
| Backhoe & Wheel Loaders | `category-backhoe.jpg` |

---

## Home Page — Other Sections

These are currently served from external URLs (Pexels / Unsplash).  
Replace them by adding files to `public/` and updating the constants in `src/routes/index.tsx`.

| Section | Constant in code | Replace with |
|---|---|---|
| Hero background video | `HERO_VIDEO` | `public/hero-video.mp4` → `/hero-video.mp4` |
| Hero video poster (still image) | `HERO_POSTER` | `public/hero-poster.jpg` → `/hero-poster.jpg` |
| About section photo | `ABOUT_IMAGE` | `public/about-image.jpg` → `/about-image.jpg` |

---

## Services Page

File: `src/routes/services.tsx` — images are inline `src` strings.

| Section | Current | Replace with |
|---|---|---|
| Hero background | Unsplash tractor | `public/services-hero.jpg` → `/services-hero.jpg` |
| Service cards (×4) | Unsplash | `public/service-{name}.jpg` |
| Mission section bg | Unsplash | `public/services-mission.jpg` |
| Feature section photo | Unsplash | `public/services-feature.jpg` |
| Tab images (×9) | Unsplash | `public/gallery-{category}-{n}.jpg` |

---

## Testimonials

File: `src/routes/index.tsx` — `testimonials` array.  
Each testimonial has an `image` field (currently Unsplash portrait photos).

| Person | Filename |
|---|---|
| Ahmed Yusuf | `public/testimonial-ahmed.jpg` |
| Maria Lopez | `public/testimonial-maria.jpg` |
| John Patel | `public/testimonial-john.jpg` |

---

## Fallback / Placeholder

| File | Purpose |
|---|---|
| `public/products/placeholder.svg` | Auto-shown when any product image file is missing (via `onError` in `ProductCard` and product detail page) |

Do not delete this file.

---

## Naming Rules

1. **All lowercase, hyphens only** — no spaces, underscores, or special characters
2. **Descriptive slug** — should match the product slug in `src/lib/products.ts`
3. **Extension matches content** — don't rename a PNG to `.jpg`; use the real format
4. **Adding a new product** — add the product to `src/lib/products.ts` with `image: "/products/{slug}.jpg"`, then drop the image file into `public/products/`
