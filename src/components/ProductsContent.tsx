"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Filter, X } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { categories, sortedProducts, type Category } from "../lib/products";

export function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Read active category from URL; validate against known categories
  const rawCategory = searchParams.get("category");
  const active: Category | "All" =
    rawCategory && (categories as string[]).includes(rawCategory)
      ? (rawCategory as Category)
      : "All";

  function selectCategory(cat: Category | "All") {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products", { scroll: false });
    setMobileFilterOpen(false);
  }

  const filtered = useMemo(() => {
    if (active === "All") return sortedProducts;
    return sortedProducts.filter((p) => p.category === active);
  }, [active]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: sortedProducts.length };
    for (const c of categories) map[c] = sortedProducts.filter((p) => p.category === c).length;
    return map;
  }, []);

  const Sidebar = (
    <aside className="bg-background border border-border rounded-2xl p-6">
      <h3 className="font-heading text-lg font-bold mb-4 flex items-center gap-2">
        <Filter size={18} className="text-primary" /> Categories
      </h3>
      <ul className="space-y-1">
        {(["All", ...categories] as const).map((c) => {
          const isActive = active === c;
          return (
            <li key={c}>
              <button
                onClick={() => selectCategory(c)}
                className={`w-full flex items-center justify-between text-left px-3 py-2.5 rounded-md text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-white font-semibold"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <span>{c}</span>
                <span className={`text-xs ${isActive ? "text-white/80" : "text-muted-foreground"}`}>
                  {counts[c] ?? 0}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );

  return (
    <>
      {/* Hero */}
      <section className="relative h-[34vh] min-h-[240px] flex items-center justify-center text-white text-center">
        <img
          src="/products-hero.jpg"
          alt="G&W Agro Impex — tractors, excavators, and farm equipment for export"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark/70" />
        <div className="relative z-10">
          <p className="text-xs tracking-[0.3em] text-white/80">
            <Link href="/" className="hover:text-accent">
              HOME
            </Link>{" "}
            / <span className="text-accent">OUR PRODUCTS</span>
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold mt-2">
            Our Products
          </h1>
        </div>
      </section>

      <section className="py-16 bg-muted min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          {/* Mobile filter button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="w-full bg-primary text-white font-medium px-4 py-3 rounded-md flex items-center justify-center gap-2"
            >
              <Filter size={18} /> Filter Categories
            </button>
          </div>

          {/* Desktop sidebar */}
          <div className="hidden lg:block sticky top-24 self-start">{Sidebar}</div>

          {/* Mobile drawer */}
          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-black/50"
                onClick={() => setMobileFilterOpen(false)}
              />
              <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-background p-4 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading text-lg font-bold">Filter</h3>
                  <button onClick={() => setMobileFilterOpen(false)} aria-label="Close">
                    <X />
                  </button>
                </div>
                {Sidebar}
              </div>
            </div>
          )}

          {/* Products grid */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
                {filtered.length === 1 ? "product" : "products"}
                {active !== "All" && (
                  <>
                    {" "}
                    in <span className="font-semibold text-primary">{active}</span>
                  </>
                )}
              </p>
            </div>
            {filtered.length === 0 ? (
              <div className="bg-background rounded-2xl p-12 text-center border border-border">
                <p className="text-muted-foreground">No products found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((p) => (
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
            )}
          </div>
        </div>
      </section>
    </>
  );
}
