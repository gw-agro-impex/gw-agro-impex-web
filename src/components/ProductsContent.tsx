"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChevronDown, Filter, X } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { PartnerMarquee } from "./PartnerMarquee";
import { categories, productBrands, sortedProducts, type Category } from "../lib/products";

const HP_RANGES = [
  { label: "Under 50 HP", value: "under50", test: (hp: number) => hp < 50 },
  { label: "50–100 HP",   value: "50to100", test: (hp: number) => hp >= 50 && hp <= 100 },
  { label: "100 HP+",     value: "100plus", test: (hp: number) => hp > 100 },
] as const;

type HpRange = (typeof HP_RANGES)[number]["value"];

// ── Collapsible section inside the filter panel ───────────────────────────────
function FilterSection({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-border first:border-t-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="font-heading font-bold text-sm">{title}</span>
        <ChevronDown
          size={15}
          className={`text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="pb-4 -mt-1 max-h-52 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {children}
        </div>
      )}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Which collapsible sections are open
  const [sectionsOpen, setSectionsOpen] = useState({
    categories: true,
    brand: true,
    hp: true,
  });
  function toggleSection(key: keyof typeof sectionsOpen) {
    setSectionsOpen((s) => ({ ...s, [key]: !s[key] }));
  }

  // Active filter values from URL
  const rawCategory = searchParams.get("category");
  const active: Category | "All" =
    rawCategory && (categories as string[]).includes(rawCategory)
      ? (rawCategory as Category)
      : "All";

  const activeBrand = searchParams.get("brand") ?? "All";

  const rawHp = searchParams.get("hp") as HpRange | null;
  const activeHp: HpRange | "All" =
    rawHp && HP_RANGES.some((r) => r.value === rawHp) ? rawHp : "All";

  const isTractorView = active === "Tractors | Attachments";

  function updateFilter(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "All") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    if (key === "category" && value !== "Tractors | Attachments") {
      params.delete("hp");
    }
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products", { scroll: false });
    setMobileFilterOpen(false);
  }

  // Filtered products
  const filtered = useMemo(() => {
    return sortedProducts.filter((p) => {
      if (active !== "All" && p.category !== active) return false;
      if (activeBrand !== "All" && p.brand !== activeBrand) return false;
      if (activeHp !== "All" && p.hp !== undefined) {
        const range = HP_RANGES.find((r) => r.value === activeHp);
        if (range && !range.test(p.hp)) return false;
      }
      return true;
    });
  }, [active, activeBrand, activeHp]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: sortedProducts.length };
    for (const c of categories) map[c] = sortedProducts.filter((p) => p.category === c).length;
    return map;
  }, []);

  // ── Sidebar JSX ─────────────────────────────────────────────────────────────
  const Sidebar = (
    <aside className="bg-background border border-border rounded-2xl overflow-hidden flex flex-col max-h-[calc(100vh-7rem)]">
      {/* Panel header — stays fixed at top */}
      <div className="px-5 py-4 border-b border-border flex items-center gap-2 bg-muted/50 shrink-0">
        <Filter size={15} className="text-primary" />
        <span className="font-heading font-bold text-sm">Filters</span>
      </div>

      <div className="px-5 overflow-y-auto flex-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {/* Categories */}
        <FilterSection
          title="Categories"
          open={sectionsOpen.categories}
          onToggle={() => toggleSection("categories")}
        >
          <ul className="space-y-0.5">
            {(["All", ...categories] as const).map((c) => {
              const isActive = active === c;
              return (
                <li key={c}>
                  <button
                    onClick={() => updateFilter("category", c === "All" ? null : c)}
                    className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-md text-sm transition-all duration-150 ${
                      isActive
                        ? "bg-primary text-white font-semibold"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{c}</span>
                    <span className={`text-xs ${isActive ? "text-white/70" : "text-muted-foreground"}`}>
                      {counts[c] ?? 0}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </FilterSection>

        {/* Brand */}
        <FilterSection
          title="Brand"
          open={sectionsOpen.brand}
          onToggle={() => toggleSection("brand")}
        >
          <ul className="space-y-0.5">
            {["All", ...productBrands].map((b) => {
              const isActive = activeBrand === b;
              return (
                <li key={b}>
                  <button
                    onClick={() => updateFilter("brand", b === "All" ? null : b)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all duration-150 ${
                      isActive
                        ? "bg-primary text-white font-semibold"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {b}
                  </button>
                </li>
              );
            })}
          </ul>
        </FilterSection>

        {/* HP Range — only when tractors category is active */}
        {isTractorView && (
          <FilterSection
            title="HP Range"
            open={sectionsOpen.hp}
            onToggle={() => toggleSection("hp")}
          >
            <ul className="space-y-0.5">
              {([{ label: "All HP", value: "All" }, ...HP_RANGES] as const).map((r) => {
                const isActive = activeHp === r.value;
                return (
                  <li key={r.value}>
                    <button
                      onClick={() =>
                        updateFilter("hp", r.value === "All" ? null : r.value)
                      }
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all duration-150 ${
                        isActive
                          ? "bg-primary text-white font-semibold"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      {r.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </FilterSection>
        )}
      </div>
    </aside>
  );

  // ── Labels for active-filter summary ────────────────────────────────────────
  const hpLabel = HP_RANGES.find((r) => r.value === activeHp)?.label;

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
            <Link href="/" className="hover:text-accent">HOME</Link>
            {" "}/ <span className="text-accent">OUR PRODUCTS</span>
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold mt-2">
            Our Products
          </h1>
        </div>
      </section>

      {/* Brand strip */}
      <PartnerMarquee />

      <section className="py-16 bg-muted min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">

          {/* Mobile filter button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="w-full bg-primary text-white font-medium px-4 py-3 rounded-md flex items-center justify-center gap-2"
            >
              <Filter size={18} /> Filter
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
            <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
                {filtered.length === 1 ? "product" : "products"}
                {active !== "All" && (
                  <> in <span className="font-semibold text-primary">{active}</span></>
                )}
                {activeBrand !== "All" && (
                  <> · <span className="font-semibold text-primary">{activeBrand}</span></>
                )}
                {activeHp !== "All" && hpLabel && (
                  <> · <span className="font-semibold text-primary">{hpLabel}</span></>
                )}
              </p>
            </div>

            {filtered.length === 0 ? (
              <div className="bg-background rounded-2xl p-12 text-center border border-border">
                <p className="text-muted-foreground">No products match the selected filters.</p>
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
