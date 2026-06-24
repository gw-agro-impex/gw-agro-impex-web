# G&W Agro Impex — Website

Official website for **G&W Agro Impex Pvt. Ltd.**, an agriculture machinery export company based in Amdabad (Shirur), Maharashtra, India.

The site showcases a product catalog (tractors, excavators, backhoes, skid steers, generators, and more) and lets buyers send export inquiries directly to the team.

**Live:** Deployed on [Lovable](https://lovable.dev)

---

## Tech Stack

- **React 19** + **TypeScript 5.8**
- **TanStack Router v1** — file-based routing with SSR via TanStack Start + Nitro
- **Tailwind CSS v4** — design tokens in `src/styles.css`, no `tailwind.config.ts`
- **Resend** — transactional email for inquiry forms
- **Vite 8** — build tooling via `@lovable.dev/vite-tanstack-config`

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

## Linting

```bash
npm run lint
```
