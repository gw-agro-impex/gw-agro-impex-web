# G&W Agro Impex — Website

Official website for **G&W Agro Impex Pvt. Ltd.**, an agriculture machinery export company based in Amdabad (Shirur), Maharashtra, India.

The site showcases a product catalog (tractors, excavators, backhoes, skid steers, generators, and more) and lets buyers send export inquiries directly to the team.

---

## Tech Stack

- **React 19** + **TypeScript 5.8**
- **TanStack Router v1** — file-based routing with SSR via TanStack Start
- **Tailwind CSS v4** — design tokens in `src/styles.css`, no `tailwind.config.ts`
- **Resend** — transactional email for inquiry forms
- **Vite 8** — build tooling (fully independent, no Lovable dependency)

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

## Build

```bash
# Production build
npm run build

# Preview the production build locally
npm run preview
```

Build output:
- `dist/client/` — static assets (HTML, CSS, JS)
- `dist/server/server.js` — SSR server entry

---

## Project Structure

```
src/
  routes/         Pages — index.tsx, products.tsx, products.$slug.tsx, contact.tsx
  components/     Shared UI — Navbar, Footer, ProductCard, InquiryModal, etc.
  lib/
    products.ts   Product catalog (30+ products, 9 categories)
    email.ts      Server functions for sending inquiry emails via Resend
    utils.ts      cn() helper (clsx + tailwind-merge)
  styles.css      Tailwind v4 config + design tokens + global styles

public/
  products/       Product and category images
  favicon.svg     SVG favicon
  hero-video.mp4  Home hero background video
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

Both the product inquiry modal and the contact page form send emails to `exports@gwagroimpex.com` using Resend server functions defined in `src/lib/email.ts`.

To change the destination email, update the `TO` constant at the top of `src/lib/email.ts`.

---

## Deployment

This app uses SSR (server-side rendering) and server functions for email — it requires a Node.js runtime. Static hosts like GitHub Pages will not work.

### Railway (recommended — free tier)

Railway runs a real Node.js process, so SSR and email server functions work correctly.

1. Connect your GitHub repo on [railway.app](https://railway.app)
2. Set the following in Railway's service settings:
   - **Build command:** `npm run build`
   - **Start command:** `npx vite preview --host --port $PORT`
3. Add environment variable: `RESEND_API_KEY=re_...`
4. Railway provides a free `.railway.app` subdomain immediately
5. Add your custom domain in Railway's settings once you have one

**Cost:** $5 free credit/month — sufficient for a low-traffic business site.

---

### Vercel / Netlify (static only — email forms won't work)

Vercel and Netlify can serve the app as a static SPA, but the inquiry and contact forms **will not send emails** because `createServerFn` (used for Resend) requires server-side execution. TanStack Start v1 does not yet have an official Vercel/Netlify SSR adapter.

If you only need the static pages (no email), add a `vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist/client",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Then add `RESEND_API_KEY` in the platform's environment variable settings.

---

### Custom Domain

All three platforms (Railway, Vercel, Netlify) let you attach a custom domain for free once you have one. No code changes are needed — just a DNS record pointing to the host.

---

## Linting

```bash
npm run lint
```
