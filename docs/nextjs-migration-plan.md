# Migration Plan: TanStack Start → Next.js App Router

Goal: Move to Next.js + Vercel free hosting. Zero design, style, or functionality changes.

---

## What Changes vs What Stays

### Stays Identical (zero edits needed)
- All component logic and JSX — `StatsTicker`, `PartnerMarquee`, `WhatsAppButton`, `InquiryModal`
- `src/lib/products.ts` — product catalog
- `src/lib/utils.ts` — cn() helper
- `src/styles.css` → becomes `app/globals.css` (same content, no changes)
- `public/` — all images, video, favicon
- Tailwind classes throughout every component
- Resend email HTML templates

### Changes (framework wiring only — no design/logic changes)
| What | From | To |
|---|---|---|
| Routing | TanStack file-based routes | Next.js App Router `app/` directory |
| Root layout | `__root.tsx` | `app/layout.tsx` |
| Page components | `createFileRoute(...)({ component })` | `export default function Page()` |
| Page meta | `head()` in route config | `export const metadata` or `generateMetadata()` |
| Dynamic route | `products.$slug.tsx` + `loader` | `app/products/[slug]/page.tsx` + `params` |
| Link component | `<Link to="/">` | `<Link href="/">` |
| Imperative nav | `useNavigate()` from TanStack | `useRouter()` from `next/navigation` |
| Active path | `useRouterState(...)` | `usePathname()` from `next/navigation` |
| Email server fns | `createServerFn` in `email.ts` | Next.js Route Handlers in `app/api/` |
| Form submissions | Call `serverFn({ data })` directly | `fetch('/api/...', { method: 'POST' })` |
| Build tool | Vite + TanStack Start plugin | Next.js compiler |
| Config file | `vite.config.ts` | `next.config.ts` |
| CSS setup | `@tailwindcss/vite` plugin | `@tailwindcss/postcss` + `postcss.config.mjs` |

---

## File Structure After Migration

```
app/
  layout.tsx              ← was __root.tsx
  page.tsx                ← was routes/index.tsx
  globals.css             ← was src/styles.css (identical content)
  products/
    page.tsx              ← was routes/products.tsx
    [slug]/
      page.tsx            ← was routes/products.$slug.tsx
  contact/
    page.tsx              ← was routes/contact.tsx
  api/
    inquiries/
      product/
        route.ts          ← was sendProductInquiry in email.ts
      contact/
        route.ts          ← was sendContactInquiry in email.ts

components/               ← was src/components/ (minor import changes only)
  Navbar.tsx
  Footer.tsx
  ProductCard.tsx
  InquiryModal.tsx
  ...

lib/                      ← was src/lib/
  products.ts             ← identical
  utils.ts                ← identical
  email.ts                ← keep HTML template helpers only, remove createServerFn

public/                   ← identical, no changes

next.config.ts            ← new
postcss.config.mjs        ← new
```

### Deleted after migration
- `src/routes/` (entire directory)
- `src/server.ts`, `src/start.ts`, `src/router.tsx`
- `src/routeTree.gen.ts`
- `vite.config.ts`

---

## API Changes Cheatsheet

### Link
```tsx
// Before (TanStack Router)
import { Link } from "@tanstack/react-router"
<Link to="/products">Products</Link>
<Link to="/products/$slug" params={{ slug: product.slug }}>View</Link>

// After (Next.js)
import Link from "next/link"
<Link href="/products">Products</Link>
<Link href={`/products/${product.slug}`}>View</Link>
```

### Imperative navigation
```tsx
// Before
import { useNavigate } from "@tanstack/react-router"
const navigate = useNavigate()
navigate({ to: "/products/$slug", params: { slug } })

// After
import { useRouter } from "next/navigation"
const router = useRouter()
router.push(`/products/${slug}`)
```

### Active pathname (Navbar)
```tsx
// Before
import { useRouterState } from "@tanstack/react-router"
const pathname = useRouterState({ select: (s) => s.location.pathname })

// After
import { usePathname } from "next/navigation"
const pathname = usePathname()
```

### Page + metadata
```tsx
// Before (TanStack)
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — G&W Agro Impex" }] }),
  component: ContactPage,
})

// After (Next.js)
export const metadata = { title: "Contact — G&W Agro Impex" }
export default function ContactPage() { ... }
```

### Dynamic page + metadata
```tsx
// Before (TanStack)
export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => ({ product: getProduct(params.slug) }),
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData.product.name} — G&W Agro Impex` }],
  }),
  component: ProductDetail,
})
function ProductDetail() {
  const { product } = Route.useLoaderData()
}

// After (Next.js)
export async function generateMetadata({ params }) {
  const product = getProduct((await params).slug)
  return { title: `${product.name} — G&W Agro Impex` }
}
export default async function ProductDetail({ params }) {
  const product = getProduct((await params).slug)
  // ...
}
```

### Email: server function → Route Handler
```tsx
// Before — src/lib/email.ts
export const sendProductInquiry = createServerFn({ method: "POST" })
  .inputValidator((raw) => schema.parse(raw))
  .handler(async ({ data }) => { /* Resend call */ })

// After — app/api/inquiries/product/route.ts
export async function POST(request: Request) {
  const data = schema.parse(await request.json())
  /* same Resend call */
  return Response.json({ ok: true })
}
```

### Calling email from components
```tsx
// Before (InquiryModal, contact.tsx)
await sendProductInquiry({ data: formData })

// After
await fetch("/api/inquiries/product", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData),
})
```

---

## Step-by-Step Migration

### Step 1 — Init Next.js project
Create a fresh Next.js project alongside or replace the current one:
```bash
npx create-next-app@latest . --typescript --app --no-tailwind --no-eslint --no-src-dir
```
Options: TypeScript yes, App Router yes, Tailwind no (we install v4 manually), src dir no.

### Step 2 — Install dependencies
```bash
# Remove TanStack/Vite packages
npm uninstall @tanstack/react-router @tanstack/react-start @tanstack/router-plugin @tanstack/react-query vite @vitejs/plugin-react @tailwindcss/vite vite-tsconfig-paths

# Install Next.js + Tailwind v4 for Next.js
npm install next
npm install -D @tailwindcss/postcss postcss
```
Keep: `react`, `react-dom`, `lucide-react`, `react-icons`, `resend`, `zod`, `clsx`, `tailwind-merge`, `tailwindcss`, `typescript`, `@types/react`, `@types/react-dom`, `@types/node`

Update scripts in `package.json`:
```json
"dev": "next dev",
"build": "next build",
"start": "next start",
"lint": "next lint"
```

### Step 3 — Tailwind v4 setup for Next.js
Create `postcss.config.mjs`:
```js
export default { plugins: { "@tailwindcss/postcss": {} } }
```
Move `src/styles.css` → `app/globals.css` (content stays identical).

### Step 4 — Root layout (`app/layout.tsx`)
Convert `__root.tsx` to `app/layout.tsx`:
- Keep Navbar, Footer, WhatsAppButton in the same positions
- Import `globals.css` here
- Add Google Fonts links, favicon link, global meta

### Step 5 — Migrate components (import changes only)
In each component, replace TanStack imports with Next.js equivalents:
- `Navbar.tsx` — `Link` (to → href), `usePathname` (active state)
- `Footer.tsx` — `Link` (to → href)
- `CTABanner.tsx` — `Link` (to → href)
- `ProductCard.tsx` — `useRouter` (push instead of navigate)

All other components (`InquiryModal`, `StatsTicker`, `PartnerMarquee`, `WhatsAppButton`) — **no changes**.

### Step 6 — Home page (`app/page.tsx`)
Copy component JSX from `routes/index.tsx` verbatim.
Replace `export const Route = createFileRoute(...)` with:
```tsx
export const metadata = { title: "...", description: "..." }
export default function Home() { ... }
```

### Step 7 — Products listing (`app/products/page.tsx`)
Copy component JSX from `routes/products.tsx` verbatim.
Remove the `<Outlet />` / pathname check (no longer needed — Next.js handles nesting automatically).
Add `export const metadata` for the page.

### Step 8 — Product detail (`app/products/[slug]/page.tsx`)
Copy component JSX from `routes/products.$slug.tsx` verbatim.
Replace `loader` + `Route.useLoaderData()` with page `params`:
```tsx
export default async function ProductDetail({ params }) {
  const product = getProduct((await params).slug)
  if (!product) notFound()  // from next/navigation
  // same JSX
}
```
Move the not-found UI to `app/products/[slug]/not-found.tsx`.

### Step 9 — Contact page (`app/contact/page.tsx`)
Copy component JSX from `routes/contact.tsx` verbatim.
Add `export const metadata`. Update form submit to `fetch('/api/inquiries/contact', ...)`.

### Step 10 — Route Handlers (email API)
Create `app/api/inquiries/product/route.ts`:
- Move the Zod schema and Resend logic from `sendProductInquiry` handler
- Export `async function POST(request: Request)`

Create `app/api/inquiries/contact/route.ts`:
- Same pattern for `sendContactInquiry`

Update `InquiryModal.tsx` and `contact.tsx` to call `fetch('/api/inquiries/...')` instead of the server functions.

### Step 11 — next.config.ts
```ts
import type { NextConfig } from "next"
const nextConfig: NextConfig = {}
export default nextConfig
```

### Step 12 — Test locally
```bash
npm run dev   # http://localhost:3000
```
Test in order:
- [ ] Home page loads, hero video plays
- [ ] Category cards scroll horizontally
- [ ] Products listing filters work
- [ ] Product detail page opens, images load
- [ ] "Send Inquiry" modal opens, both steps work, email sends
- [ ] Contact form submits, email sends
- [ ] WhatsApp button tooltip appears on hover
- [ ] Navbar links highlight active page
- [ ] Mobile hamburger menu works
- [ ] Footer categories list correctly

### Step 13 — Deploy to Vercel
```bash
# Push to GitHub, then connect on vercel.com
# Or use Vercel CLI:
npx vercel --prod
```
Add environment variable in Vercel dashboard: `RESEND_API_KEY=re_...`

---

## Common Gotchas

| Gotcha | Detail |
|---|---|
| `useRouter`, `usePathname`, `useSearchParams` need `"use client"` | Any component using these hooks must have `"use client"` at the top |
| `InquiryModal` uses `useState` — needs `"use client"` | Add directive, it already works as a client component |
| Product detail page is a Server Component by default | No `useState` in the page itself — it just passes product data to client components |
| `params` is now async in Next.js 15 | Always `await params` before accessing `.slug` |
| Tailwind v4 `@source` path | Update to `@source "../"` or `@source "./"` from the app root |
| Google Fonts `<link>` in layout | Goes inside `<head>` in `app/layout.tsx` — same as `__root.tsx` |
| `notFound()` import | From `next/navigation`, not TanStack |

---

## Estimated Effort

| Step | Effort |
|---|---|
| Steps 1–3: Setup + Tailwind | ~30 min |
| Step 4: Root layout | ~20 min |
| Step 5: Component imports | ~30 min |
| Steps 6–9: Pages | ~1 hour |
| Step 10: Route Handlers | ~30 min |
| Steps 11–12: Config + testing | ~30 min |
| Step 13: Deploy | ~15 min |
| **Total** | **~3.5 hours** |
