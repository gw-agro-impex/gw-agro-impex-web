import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { RefreshCcw, Truck, MapPin, Check, Star } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { StatsTicker } from "../components/StatsTicker";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AgriForce Tractors — Tractor Import & Export Worldwide" },
      { name: "description", content: "Premium tractors and agricultural machinery shipped globally with end-to-end logistics support." },
    ],
  }),
  component: Home,
});

// TODO: Replace with actual tractor/product images
const products = [
  { name: "Compact Utility Tractor", image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=600&q=80" },
  { name: "Heavy Duty Farm Tractor", image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80" },
  { name: "Mini Power Tractor", image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&q=80" },
  { name: "Row Crop Tractor", image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80" },
  { name: "4WD Tractor", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80" },
  { name: "Orchard Tractor", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80" },
];

const deals = [
  { name: "Tractor Loader Attachment", image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=500&q=80" },
  { name: "Heavy Plough Set", image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=500&q=80" },
  { name: "Rotavator Unit", image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=500&q=80" },
  { name: "Tractor Trailer", image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=500&q=80" },
];

const gallery = [
  "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=500&q=80",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=80",
  "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=500&q=80",
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&q=80",
  "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&q=80",
  "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=500&q=80",
];

const articles = [
  { title: "Global Tractor Export Market Surges in 2024", author: "Ravi K.", date: "July 12, 2024", image: gallery[0], color: "bg-primary" },
  { title: "How to Choose the Right Tractor for Your Farm", author: "Asha P.", date: "July 8, 2024", image: gallery[1], color: "bg-accent" },
  { title: "Import Regulations for Agricultural Machinery", author: "Mehul S.", date: "July 1, 2024", image: gallery[2], color: "bg-olive" },
];

const testimonials = [
  { name: "Ahmed Yusuf", role: "Farm Owner, Kenya", quote: "AgriForce delivered our tractors on time, with full customs support. Outstanding service.", image: gallery[0] },
  { name: "Maria Lopez", role: "Importer, Mexico", quote: "Reliable partner with consistent quality and great communication.", image: gallery[1] },
  { name: "John Patel", role: "Dealer, UK", quote: "Best pricing and a true global network. We expanded our business thanks to them.", image: gallery[2] },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center text-white">
        <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600&q=80" alt="Tractor field" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
          <p className="font-display tracking-widest uppercase text-xs text-accent text-2xl md:text-3xl mb-3">Tractor Import</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl leading-tight max-w-3xl">& Export Worldwide</h1>
          <p className="mt-5 max-w-xl text-white/80">Premium tractors and agricultural machinery shipped to 20+ countries with end-to-end logistics support.</p>
          <a href="#products" className="inline-block mt-8 bg-primary px-7 py-3 rounded-md font-semibold hover:bg-primary/90 transition-all duration-200">Discover More</a>
        </div>
        <div className="absolute -bottom-8 left-4 right-4 md:left-16 md:right-16 z-10">
          <div className="bg-background text-foreground shadow-2xl rounded-lg grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
            {[
              { Icon: RefreshCcw, label: "Flexible Payment Terms" },
              { Icon: Truck, label: "Worldwide Shipping" },
              { Icon: MapPin, label: "Global Network" },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-3 p-5">
                <Icon className="text-primary" size={26} />
                <p className="font-display text-lg font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-accent font-display tracking-widest uppercase text-sm">Freshly Added</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-2">Our Tractor Range</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p => <ProductCard key={p.name} {...p} />)}
          </div>
        </div>
      </section>

      {/* Promo Banner Pair */}
      <section className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-lg overflow-hidden bg-primary text-white p-10 min-h-[260px] flex flex-col justify-end">
            <img src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=900&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
            <div className="relative">
              <h3 className="font-display text-3xl font-bold mb-4 max-w-xs">Quality Tractors Direct From Manufacturers</h3>
              <a href="#" className="inline-block bg-accent text-dark font-semibold px-6 py-2 rounded-md hover:bg-accent/90 transition-all">Order Now</a>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden text-white p-10 min-h-[260px] flex flex-col justify-end">
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-dark/60" />
            <div className="relative">
              <h3 className="font-display text-3xl font-bold mb-4 max-w-xs">Premium Machinery Delivered Worldwide</h3>
              <a href="#" className="inline-block bg-primary px-6 py-2 rounded-md font-semibold hover:bg-primary/90 transition-all">Order Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width CTA */}
      <section className="relative py-24 text-white text-center">
        <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1600&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-dark/70" />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Import & Export Tractors With Confidence</h2>
          <a href="/contact" className="inline-block bg-primary px-7 py-3 rounded-md font-semibold hover:bg-primary/90 transition-all">Get In Touch</a>
        </div>
      </section>

      {/* Hot Deals */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-accent font-display tracking-widest uppercase text-sm">Limited Offers</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-2">Today's Hot Deal</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {deals.map(d => <ProductCard key={d.name} {...d} price="Special Price" rating={4} />)}
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=900&q=80" alt="Tractor in field" className="rounded-lg w-full h-[480px] object-cover" />
          <div>
            <p className="text-accent font-display tracking-widest uppercase text-sm mb-2">What We Offer</p>
            <h2 className="font-display text-4xl font-bold mb-5">Premium Tractors for Global Agriculture</h2>
            <p className="text-muted-foreground mb-3">AgriForce Tractors connects farmers and dealers across 20+ countries with reliable, high-performance machinery sourced directly from leading manufacturers.</p>
            <p className="text-muted-foreground mb-6">From small utility models to heavy-duty 4WDs, we deliver tractors built for every terrain — backed by full logistics and after-sales support.</p>
            <ul className="space-y-3 mb-8">
              {["Certified Global Exporters", "End-to-End Logistics Support"].map(t => (
                <li key={t} className="flex items-center gap-3"><Check className="text-primary" size={20} /><span className="font-medium">{t}</span></li>
              ))}
            </ul>
            <a href="/services" className="inline-block bg-primary text-white font-semibold px-7 py-3 rounded-md hover:bg-primary/90 transition-all">Read More</a>
          </div>
        </div>
      </section>

      <StatsTicker />

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-accent font-display tracking-widest uppercase text-sm">Testimonials</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-2">What They Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="relative rounded-lg overflow-hidden min-h-[320px] text-white p-7 flex flex-col justify-end">
                <img src={t.image} alt={t.name} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-dark/70" />
                <div className="relative">
                  <div className="flex gap-0.5 text-accent mb-3">{Array.from({length:5}).map((_,i) => <Star key={i} size={14} fill="currentColor" />)}</div>
                  <p className="mb-4">"{t.quote}"</p>
                  <p className="font-display text-lg font-semibold">{t.name}</p>
                  <p className="text-xs text-white/70">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-accent font-display tracking-widest uppercase text-sm">Newsroom</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-2">News & Articles</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map(a => (
              <article key={a.title} className="bg-background rounded-lg overflow-hidden border border-border hover:shadow-xl transition-all">
                <div className="aspect-video overflow-hidden"><img src={a.image} alt={a.title} className="w-full h-full object-cover" /></div>
                <div className="p-6">
                  <p className="text-xs text-muted-foreground mb-2">{a.date}</p>
                  <h3 className="font-display text-xl font-semibold mb-4">{a.title}</h3>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full ${a.color} text-white grid place-items-center text-xs font-bold`}>{a.author[0]}</div>
                    <span className="text-sm text-muted-foreground">{a.author}</span>
                    <a href="#" className="ml-auto text-primary text-sm hover:text-accent">Read more →</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-background">
        <div className="text-center mb-10 px-4">
          <p className="text-accent font-display tracking-widest uppercase text-sm">@agriforce</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-2">Follow Our Work</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-0">
          {gallery.map((src, i) => (
            <a key={i} href="#" className="relative group aspect-square overflow-hidden">
              <img src={src} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/50 transition-all duration-200 grid place-items-center">
                <span className="opacity-0 group-hover:opacity-100 text-white font-display text-lg">View →</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
