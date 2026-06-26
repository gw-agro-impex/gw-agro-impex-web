# G&W Agro Impex — Website

Official website for **G&W Agro Impex Pvt. Ltd.**, an agriculture machinery export company based in Amdabad (Shirur), Maharashtra, India.

The site showcases a product catalog (tractors, excavators, backhoes, skid steers, generators, and more) and lets buyers send export inquiries directly to the team.

---

## Tech Stack

- **Next.js 15** (App Router) — SSR, file-based routing, API routes
- **React 19** + **TypeScript 5.8**
- **Tailwind CSS v4** — design tokens in `src/app/globals.css`, no `tailwind.config.ts`
- **Resend** — transactional email for inquiry forms via Next.js Route Handlers
- Deployed on **Vercel** (free tier, full SSR support)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the project root:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
```

Get your API key from [resend.com](https://resend.com). The domain `gwagroimpex.com` must also be verified in your Resend dashboard before the contact forms can send email.

### 3. Start the dev server

```bash
npm run dev
```

Opens at `http://localhost:3000`.

---

## Build & Deploy

```bash
# Production build
npm run build

# Start production server locally
npm start
```

Build output goes to `.next/`. The app is ready for Vercel deployment — connect your GitHub repo on [vercel.com](https://vercel.com) and it deploys automatically.

---

## Project Structure

```
src/
  app/              Next.js App Router root
    layout.tsx      Root layout — Navbar, Footer, WhatsApp button, fonts, metadata
    page.tsx        Home page
    globals.css     Tailwind v4 config + design tokens + global styles
    products/       /products listing + /products/[slug] detail pages
    contact/        /contact page
    api/            Route handlers for email (POST /api/inquiries/*)

  components/       Shared UI components
    Navbar.tsx      Sticky header — desktop + mobile hamburger
    Footer.tsx      4-column footer
    HomeContent.tsx Home page sections (hero video, about, categories, testimonials)
    ProductsContent.tsx  Products listing with sidebar category filter
    ProductDetailContent.tsx  Product detail — specs, variants, related products
    ContactContent.tsx   Contact form with Google Maps embed
    InquiryModal.tsx     2-step inquiry modal
    ProductCard.tsx      Reusable product card
    PartnerMarquee.tsx   Auto-scrolling brand strip
    StatsTicker.tsx      Stats section
    WhatsAppButton.tsx   Fixed WhatsApp button

  lib/
    products.ts     Product catalog (30+ products, 9 categories)
    email-server.ts Email functions + Zod schemas + HTML templates
    utils.ts        cn() helper (clsx + tailwind-merge)

  assets/
    gw-logo.jpeg    Company logo

public/
  products/         Product images: {slug}.jpg, category-*.jpg
  favicon.svg
  hero-video.mp4
  about-image-v2.png
  ...
```

For architecture details, design system tokens, and development conventions, see [CLAUDE.md](./CLAUDE.md).

---

## Adding Products

1. Add a product object to `src/lib/products.ts`
2. Use a `kebab-case` slug
3. Place the product image at `public/products/{slug}.jpg`

The product detail page at `/products/{slug}` works automatically — no route file needed.

---

## Contact Form & Inquiry Emails

Both the product inquiry modal and the contact page form send emails to `exports@gwagroimpex.com` using Resend, via Next.js API routes in `src/app/api/inquiries/`.

To change the destination email, update the `TO` constant at the top of `src/lib/email-server.ts`.

---

## Deployment

### Vercel (recommended — free, full SSR)

1. Push the repo to GitHub
2. Connect it on [vercel.com](https://vercel.com) — import the repository
3. Add environment variable: `RESEND_API_KEY=re_...`
4. Vercel auto-detects Next.js and deploys — no extra config needed
5. Add your custom domain in Vercel project settings

**Cost:** Free for hobby/business sites on Vercel's Hobby plan.

### Custom Domain

Connect your domain in Vercel project settings → Domains. Add a CNAME or A record as Vercel instructs — no code changes needed.

---

## Linting

```bash
npm run lint
```
