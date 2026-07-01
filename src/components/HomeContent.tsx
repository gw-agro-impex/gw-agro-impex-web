"use client";

import Link from "next/link";
import { Check, Globe, Truck, ShieldCheck, ArrowRight } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { StatsTicker } from "./StatsTicker";
import { categories, sortedProducts } from "../lib/products";

const BRAND_LOGOS = [
  { name: "John Deere", slug: "john-deere" },
  { name: "Kubota", slug: "kubota" },
  { name: "Massey Ferguson", slug: "massey-ferguson" },
  { name: "New Holland", slug: "new-holland" },
  { name: "Mahindra", slug: "mahindra" },
  // { name: "TAFE", slug: "tafe" },
  // { name: "Solis", slug: "solis" },
  // { name: "Yanmar", slug: "yanmar" },
  // { name: "Deutz-Fahr", slug: "deutz-fahr" },
  { name: "Caterpillar", slug: "caterpillar" },
  { name: "JCB", slug: "jcb" },
  { name: "Hitachi", slug: "hitachi" },
  { name: "Komatsu", slug: "komatsu" },
  // { name: "Volvo", slug: "volvo" },
  { name: "Hyundai", slug: "hyundai" },
  { name: "SANY", slug: "sany" },
  // { name: "XCMG", slug: "xcmg" },
  // { name: "Kobelco", slug: "kobelco" },
  { name: "Bobcat", slug: "bobcat" },
  { name: "Case", slug: "case" },
  { name: "Hamm", slug: "hamm" },
  { name: "Bull", slug: "bull" },
];

const HERO_VIDEO = "/hero-video.mp4";
const HERO_POSTER = "/hero-poster.jpg";
const ABOUT_IMAGE = "/about-image-v2.png";

const CATEGORY_IMAGES: Partial<Record<string, string>> = {
  "Tractors | Attachments": "/products/category-tractors.jpg",
  "Excavators": "/products/category-excavators.jpg",
  "Backhoe / Wheel Loader": "/products/category-backhoe.jpg",
};

const CATEGORY_LABELS: Partial<Record<string, string>> = {
  "Tractors | Attachments": "Tractors & Attachments",
  "Backhoe / Wheel Loader": "Backhoe & Wheel Loaders",
  "Generators / Engine": "Generators & Engines",
};

const productCategories = categories.map((cat) => ({
  name: CATEGORY_LABELS[cat] ?? cat,
  cat,
  image:
    CATEGORY_IMAGES[cat] ??
    sortedProducts.find((p) => p.category === cat)?.image ??
    "/products/placeholder.svg",
}));

const featured = sortedProducts.slice(0, 4);

const testimonials = [
  {
    name: "Pratik Jagdale",
    role: "Farm Owner, India",
    quote:
      "G&W Agro Impex delivered our tractors on time, with full customs support. Outstanding service.",
    image: "/review-1.jpg",
  },
  {
    name: "Navnath Thorath",
    role: "Importer, India",
    quote: "Reliable partner with consistent quality and great communication throughout.",
    image: "/review-2.jpg",
  },
  {
    name: "D Shendkar",
    role: "Dealer, India",
    quote: "Best pricing and a true global network. We expanded our business thanks to them.",
    image: "/review-3.jpg",
  },
];

export function HomeContent() {
  return (
    <>
      {/* 1. Hero — video showing worldwide shipment */}
      <section className="relative min-h-[88vh] flex items-center text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_POSTER}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-dark/85 via-dark/60 to-dark/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
          <p className="font-heading tracking-[0.3em] uppercase text-xs text-accent mb-4">
            G&amp;W Agro Impex Pvt. Ltd.
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl md:text-7xl leading-[1.05] max-w-4xl">
            Global Exporter of New &amp; Used <span className="text-accent">Heavy Machinery</span> from India
          </h1>
          <p className="mt-6 max-w-xl text-white/85 text-lg">
            Your trusted global partner for premium tractors, agricultural implements, mining equipment, construction machinery, industrial systems, and genuine spare parts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary px-7 py-3.5 rounded-md font-semibold hover:bg-primary/90 transition-all duration-200"
            >
              Explore Products <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/30 px-7 py-3.5 rounded-md font-semibold hover:bg-white/20 transition-all"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Info strip — floats up over hero on md+, sits naturally on mobile */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:-mt-8">
        <div className="bg-background text-foreground shadow-2xl rounded-xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
          {[
            { Icon: Globe, label: "Global Network — 20+ Countries" },
            { Icon: Truck, label: "Door-to-Door Shipping" },
            { Icon: ShieldCheck, label: "Certified Export Quality" },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-3 p-5">
              <Icon className="text-primary shrink-0" size={26} />
              <p className="font-heading text-base md:text-lg font-semibold">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. About */}
      <section className="pt-8 md:pt-16 pb-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-accent font-heading tracking-[0.3em] uppercase text-xs mb-3">
              Welcome
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-5">
              Welcome to <span className="text-primary">G&amp;W Agro Impex</span>
            </h2>
            <p className="text-muted-foreground">
              We believe trust and customer satisfaction are the most valuable assets in business.
              Gaining your trust is the foundation of long-term, healthy relationships — and that's
              exactly how we work, every single day.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-44 h-44 rounded-full bg-primary/10 -z-10" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-accent/15 -z-10" />
              <img
                src={ABOUT_IMAGE}
                alt="G&W Agro Impex tractor"
                className="relative rounded-2xl w-full max-h-[520px] object-contain shadow-xl"
              />
            </div>
            <div>
              <p className="text-accent font-heading tracking-[0.3em] uppercase text-xs mb-3">
                About Us
              </p>
              <h3 className="font-heading text-3xl md:text-4xl font-bold mb-5 leading-tight">
                Global Expertise, Local Excellence
              </h3>
              <p className="text-muted-foreground mb-4">
                We are proud to be a one-stop solution for all your agriculture, farming and
                industrial tractor requirements. Our strong relationships with leading manufacturers
                let us offer the best product line, world's top brands, and reliable service.
              </p>
              <p className="text-muted-foreground mb-6">
                From sourcing and quality checks to packing, shipping and customs clearance — every
                step is handled by our expert team, so you receive your machinery hassle-free.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Direct partnerships with global brands",
                  "End-to-end logistics & customs support",
                  "Full after-sales coordination",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/10 grid place-items-center">
                      <Check className="text-primary" size={14} />
                    </span>
                    <span className="font-medium text-sm">{t}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3 rounded-md hover:bg-primary/90 transition-all"
              >
                Read More <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Categories */}
      <section className="py-24 bg-muted overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-accent font-heading tracking-[0.3em] uppercase text-xs mb-3">
              What We Export
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold">Product Categories</h2>
          </div>
        </div>

        {/* Horizontal scroll — full bleed so cards peek at edges */}
        <div className="px-4 md:px-8 lg:px-12">
          <div className="flex gap-5 overflow-x-auto pb-3 snap-x snap-mandatory [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-border/40 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-primary/40">
            {productCategories.map((c) => (
              <Link
                key={c.name}
                href="/products"
                className="group flex-none w-52 sm:w-60 bg-background rounded-2xl border border-border hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden snap-start"
              >
                {/* Image — contain so full machine is always visible */}
                <div className="aspect-[4/3] bg-muted/80 flex items-center justify-center overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 p-2"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/products/placeholder.svg";
                    }}
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-heading text-sm font-semibold group-hover:text-primary transition-colors leading-snug">
                    {c.name}
                  </h3>
                  <p className="text-xs text-accent mt-1.5 inline-flex items-center gap-1">
                    Explore <ArrowRight size={12} />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products row */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-accent font-heading tracking-[0.3em] uppercase text-xs mb-3">
                Featured
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold">Our Products</h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-all"
            >
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => (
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

      {/* 5. Full-width CTA */}
      <section className="relative py-24 text-white text-center">
        <img
          src="/get-in-touch.jpg"
          alt="Agriculture machinery ready for export"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark/75" />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="text-accent font-heading tracking-[0.3em] uppercase text-xs mb-3">
            Export With Confidence
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Powering Agriculture Across Borders
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-primary px-7 py-3.5 rounded-md font-semibold hover:bg-primary/90 transition-all"
          >
            Get In Touch
          </Link>
        </div>
      </section>

      {/* 6. Stats */}
      <StatsTicker />

      {/* 7. Testimonials */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-accent font-heading tracking-[0.3em] uppercase text-xs mb-3">
              Testimonials
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold">What Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="relative rounded-2xl overflow-hidden min-h-[320px] text-white p-7 flex flex-col justify-end"
              >
                <img
                  src={t.image}
                  alt={t.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-dark/20" />
                <div className="relative">
                  <p className="mb-4 text-white/90">"{t.quote}"</p>
                  <p className="font-heading text-lg font-semibold">{t.name}</p>
                  <p className="text-xs text-accent">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Brands section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-accent font-heading tracking-[0.3em] uppercase text-xs mb-3 text-center">
            Our Brands
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-12">
            Trusted Manufacturers We Work With
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {BRAND_LOGOS.map((b) => (
              <div
                key={b.slug}
                className="bg-muted border border-border rounded-xl flex items-center justify-center p-4 w-36 h-20 hover:shadow-md hover:border-primary/30 transition-all duration-200"
              >
                <img
                  src={`/brands/${b.slug}.png`}
                  alt={b.name}
                  className="max-h-10 max-w-full object-contain"
                  onError={(e) => {
                    const el = e.currentTarget;
                    el.style.display = "none";
                    const span = el.nextElementSibling as HTMLElement | null;
                    if (span) span.style.display = "block";
                  }}
                />
                <span className="hidden font-heading font-semibold text-[11px] tracking-wider text-foreground/70 text-center leading-tight">
                  {b.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
