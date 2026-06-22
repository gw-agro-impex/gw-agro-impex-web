import { Tractor } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function CTABanner() {
  return (
    <section className="relative bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div>
          <p className="text-accent font-heading tracking-widest uppercase text-sm mb-2">
            Global Export Leaders
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold max-w-xl">
            Trusted exporters of agriculture machinery worldwide
          </h2>
        </div>
        <Link
          to="/contact"
          className="bg-accent text-dark font-semibold px-7 py-3 rounded-md hover:bg-accent/90 transition-all duration-200"
        >
          Get In Touch
        </Link>
      </div>
      <Tractor className="absolute right-4 bottom-0 text-white/5" size={280} />
    </section>
  );
}
