import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Send, ArrowLeft, Truck, ShieldCheck, Globe } from "lucide-react";
import { getProduct, sortedProducts, type Product } from "../lib/products";
import { ProductCard } from "../components/ProductCard";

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
        <Link to="/products" className="text-primary hover:text-accent">
          ← Back to products
        </Link>
      </div>
    </div>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData() as { product: Product };
  const [activeImg, setActiveImg] = useState(0);
  const related = sortedProducts
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-muted border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-muted-foreground flex items-center gap-2">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-primary">
            Products
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div>
            <div className="aspect-square bg-muted rounded-2xl overflow-hidden mb-4 border border-border">
              <img
                src={product.gallery[activeImg] ?? product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      activeImg === i ? "border-primary" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <img src={g} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <span className="inline-block text-xs tracking-[0.25em] uppercase font-semibold text-accent mb-3">
              {product.category} · {product.brand}
            </span>
            <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
            <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

            {/* Key features */}
            <div className="bg-muted rounded-xl p-5 mb-6">
              <h3 className="font-heading font-bold text-sm uppercase tracking-widest mb-3 text-foreground/80">
                Key Features
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="text-primary shrink-0 mt-0.5" size={16} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-md hover:bg-primary/90 transition-all"
              >
                <Send size={16} /> Send Inquiry
              </Link>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp text-white font-semibold px-7 py-3.5 rounded-md hover:opacity-90 transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Assurance */}
            <div className="grid grid-cols-3 gap-4 border-t border-border pt-6">
              {[
                { Icon: Globe, label: "Worldwide Export" },
                { Icon: Truck, label: "Door-to-Door" },
                { Icon: ShieldCheck, label: "Quality Assured" },
              ].map(({ Icon, label }) => (
                <div key={label} className="text-center">
                  <Icon className="mx-auto text-primary mb-1" size={22} />
                  <p className="text-xs font-medium text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16 bg-muted">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">Specifications</h2>
          <div className="bg-background rounded-2xl overflow-hidden border border-border">
            <table className="w-full">
              <tbody>
                {product.specs.map((s, i) => (
                  <tr key={s.label} className={i % 2 === 0 ? "bg-muted/50" : ""}>
                    <td className="px-6 py-4 font-medium text-foreground w-1/3">{s.label}</td>
                    <td className="px-6 py-4 text-muted-foreground">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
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

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-primary hover:text-accent"
        >
          <ArrowLeft size={16} /> Back to all products
        </Link>
      </div>
    </>
  );
}
