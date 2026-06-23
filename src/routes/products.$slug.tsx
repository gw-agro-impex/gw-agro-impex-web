import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Send, ArrowLeft, Truck, ShieldCheck, Globe } from "lucide-react";
import { getProduct, sortedProducts, type Product } from "../lib/products";
import { ProductCard } from "../components/ProductCard";
import { InquiryModal } from "../components/InquiryModal";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }): { product: Product } => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.name ?? "Product"} — G&W Agro Impex` },
      {
        name: "description",
        content: loaderData?.product.shortDesc ?? "Agriculture machinery export",
      },
    ],
  }),
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="min-h-[60vh] grid place-items-center text-center px-4">
      <div>
        <h1 className="font-heading text-4xl font-bold mb-3">Product not found</h1>
        <Link to="/products" className="text-primary hover:text-accent transition-colors">
          ← Back to products
        </Link>
      </div>
    </div>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData() as { product: Product };
  const [modalOpen, setModalOpen] = useState(false);

  const related = sortedProducts
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const specs = product.specifications ? Object.entries(product.specifications) : [];
  const quickSpecs = specs.slice(0, 4);

  return (
    <>
      {/* ── Breadcrumb ─────────────────────────────────────────────────────── */}
      <nav className="bg-muted border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </div>
      </nav>

      {/* ── Main product section ────────────────────────────────────────────── */}
      <section className="bg-background py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-start">

            {/* LEFT — image + quick-spec readout */}
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-muted aspect-[4/3] border border-border">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/products/placeholder.svg";
                  }}
                />
                <span className="absolute top-4 left-4 bg-primary text-white text-[11px] font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider">
                  {product.category}
                </span>
              </div>

              {/* Quick-spec cards — instrument readout panel below the image */}
              {quickSpecs.length > 0 && (
                <div className="grid grid-cols-2 gap-3">
                  {quickSpecs.map(([label, value]) => (
                    <div key={label} className="bg-muted border border-border rounded-xl px-4 py-3.5">
                      <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-1">
                        {label}
                      </p>
                      <p className="font-heading font-bold text-base text-foreground leading-tight">
                        {String(value)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT — product info */}
            <div>
              <p className="font-heading tracking-[0.3em] uppercase text-xs text-accent mb-3">
                {product.category}
              </p>

              <h1 className="font-heading font-bold text-4xl sm:text-5xl leading-[1.05] tracking-tight mb-2">
                {product.name}
              </h1>

              {product.model && (
                <p className="text-sm text-muted-foreground mb-5 leading-snug">{product.model}</p>
              )}

              {/* Green accent rule */}
              <div className="w-10 h-[3px] bg-primary rounded-full mb-6" />

              <p className="text-muted-foreground leading-relaxed text-[15px] mb-5">
                {product.description ?? product.shortDesc}
              </p>

              {/* Ideal for — amber left-border callout */}
              {product.idealFor && (
                <div className="flex items-start gap-3 rounded-lg border border-accent/25 bg-accent/5 px-4 py-3.5 mb-6">
                  <div className="w-0.5 shrink-0 self-stretch bg-accent rounded-full" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-0.5">
                      Ideal For
                    </p>
                    <p className="text-sm text-foreground font-medium">{product.idealFor}</p>
                  </div>
                </div>
              )}

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="mb-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                    Key Features
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <span className="w-5 h-5 shrink-0 rounded-full bg-primary/10 grid place-items-center mt-0.5">
                          <Check size={11} className="text-primary" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3 mb-8">
                <button
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-md hover:bg-primary/90 transition-all duration-200"
                >
                  <Send size={16} /> Send Inquiry
                </button>
                <a
                  href="https://wa.me/919172521536"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-whatsapp text-white font-semibold px-7 py-3.5 rounded-md hover:opacity-90 transition-all"
                >
                  Chat on WhatsApp
                </a>
              </div>

              {/* Trust strip */}
              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border">
                {[
                  { Icon: Globe, label: "Worldwide Export" },
                  { Icon: Truck, label: "Door-to-Door" },
                  { Icon: ShieldCheck, label: "Quality Assured" },
                ].map(({ Icon, label }) => (
                  <div
                    key={label}
                    className="bg-muted rounded-xl flex flex-col items-center gap-2 py-4 px-2"
                  >
                    <Icon className="text-primary" size={20} />
                    <p className="text-[11px] font-medium text-muted-foreground text-center leading-tight">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Full specifications — dark data-sheet section ───────────────────── */}
      {specs.length > 0 && (
        <section className="py-16 bg-dark text-white">
          <div className="max-w-5xl mx-auto px-4">
            <p className="font-heading tracking-[0.3em] uppercase text-xs text-accent mb-3">
              Technical
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">Specifications</h2>

            <div className="rounded-2xl overflow-hidden border border-white/10">
              {specs.map(([label, value], i) => (
                <div
                  key={label}
                  className={`flex gap-4 ${i % 2 !== 0 ? "bg-white/5" : ""} ${i < specs.length - 1 ? "border-b border-white/10" : ""}`}
                >
                  <span className="w-2/5 shrink-0 px-5 py-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-white/45 self-center">
                    {label}
                  </span>
                  <span className="flex-1 px-5 py-4 text-sm font-medium text-white/90 self-center">
                    {String(value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Sub-models / variants ───────────────────────────────────────────── */}
      {product.subModels && product.subModels.length > 0 && (
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4">
            <p className="font-heading tracking-[0.3em] uppercase text-xs text-accent mb-3">Variants</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">Available Models</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.subModels.map((m) => (
                <div
                  key={m.name}
                  className="bg-background rounded-2xl overflow-hidden border border-border shadow-sm"
                >
                  {/* Model header */}
                  <div className="bg-primary px-6 py-5">
                    <h3 className="font-heading text-xl font-bold text-white">{m.name}</h3>
                    {m.idealFor && (
                      <p className="text-white/65 text-xs mt-1.5 font-medium">
                        Ideal for: {m.idealFor}
                      </p>
                    )}
                  </div>

                  {/* Model specs */}
                  {Object.entries(m.specifications).map(([label, value], i, arr) => (
                    <div
                      key={label}
                      className={`flex gap-4 ${i % 2 !== 0 ? "bg-muted/60" : ""} ${i < arr.length - 1 ? "border-b border-border" : ""}`}
                    >
                      <span className="w-2/5 shrink-0 px-5 py-3.5 text-[11px] font-semibold tracking-widest uppercase text-muted-foreground self-center">
                        {label}
                      </span>
                      <span className="flex-1 px-5 py-3.5 text-sm text-foreground self-center">
                        {String(value)}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Related products ────────────────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <p className="font-heading tracking-[0.3em] uppercase text-xs text-accent mb-3">Browse</p>
            <h2 className="font-heading text-3xl font-bold mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard
                  key={p.slug}
                  slug={p.slug}
                  name={p.name}
                  image={p.image}
                  shortDesc={p.shortDesc}
                  category={p.category}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Back navigation ─────────────────────────────────────────────────── */}
      <div className="bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-medium text-sm"
          >
            <ArrowLeft size={15} /> Back to all products
          </Link>
        </div>
      </div>

      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        product={{ name: product.name, image: product.image }}
      />
    </>
  );
}
