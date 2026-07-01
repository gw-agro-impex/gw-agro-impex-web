"use client";

import Link from "next/link";
import { Eye, Target, Building2 } from "lucide-react";

export function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center text-white text-center">
        <img
          src="/about-image-v2.png"
          alt="G&W Agro Impex — global agriculture and heavy machinery exporter"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark/70" />
        <div className="relative z-10">
          <p className="text-xs tracking-[0.3em] text-white/80">
            <Link href="/" className="hover:text-accent">HOME</Link>
            {" "}/ <span className="text-accent">ABOUT US</span>
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold mt-2">
            About Us
          </h1>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 grid place-items-center shrink-0">
              <Building2 size={18} className="text-primary" />
            </div>
            <p className="font-heading tracking-[0.3em] uppercase text-xs text-accent">
              Who We Are
            </p>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8 leading-tight">
            Company Overview
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed text-[15px]">
            <p>
              <strong className="text-foreground">G&amp;W Agro Impex Pvt. Ltd.</strong> is a
              leading global exporter and supplier of premium tractors, agricultural implements,
              mining equipment, construction machinery, industrial systems, and genuine spare parts.
              We deliver reliable, high-quality solutions to customers worldwide, backed by
              efficient logistics and dedicated customer support.
            </p>
            <p>
              Our extensive product portfolio includes mini, compact, narrow, utility,
              high-horsepower, industrial, front-loader, cab, and used tractors, along with a
              comprehensive range of agricultural implements such as cultivators, ploughs, disc
              harrows, rotary tillers, harvesters, and tractor trailers.
            </p>
            <p>
              We proudly supply equipment from globally recognized brands, including{" "}
              <strong className="text-foreground">
                John Deere, Kubota, Massey Ferguson, New Holland, Mahindra, TAFE, Solis, Yanmar,
                Deutz-Fahr, Caterpillar, JCB, Hitachi, Komatsu, Volvo, Hyundai, SANY, XCMG,
                Kobelco, Bobcat, Case, Hamm, Bull
              </strong>
              , and many more.
            </p>
            <p>
              Driven by a commitment to quality, integrity, and long-term partnerships, we provide
              dependable machinery and genuine spare parts that meet the evolving needs of customers
              across the agriculture, construction, mining, and industrial sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-muted">
        <div className="max-w-5xl mx-auto px-4">
          <p className="font-heading tracking-[0.3em] uppercase text-xs text-accent mb-3 text-center">
            Our Purpose
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12 text-center">
            Vision &amp; Mission
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-background rounded-2xl p-8 border border-border flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 grid place-items-center shrink-0">
                <Eye size={24} className="text-primary" />
              </div>
              <div>
                <div className="w-8 h-[3px] bg-accent rounded-full mb-4" />
                <h3 className="font-heading text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  "To be a globally trusted leader in exporting premium agricultural, construction,
                  mining, and industrial equipment, delivering value through quality, innovation,
                  and reliability."
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-dark text-white rounded-2xl p-8 flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-white/10 grid place-items-center shrink-0">
                <Target size={24} className="text-accent" />
              </div>
              <div>
                <div className="w-8 h-[3px] bg-accent rounded-full mb-4" />
                <h3 className="font-heading text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-white/80 leading-relaxed">
                  "To provide world-class machinery and genuine spare parts with exceptional
                  service, competitive solutions, and efficient global logistics while building
                  long-term partnerships with customers worldwide."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background border-t border-border">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">
            Ready to source your next machine?
          </h2>
          <p className="text-muted-foreground mb-8">
            Browse our full catalog or send an inquiry — our export team responds within 24 hours.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-md hover:bg-primary/90 transition-all"
            >
              View Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-border px-7 py-3.5 rounded-md font-semibold hover:bg-muted transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
