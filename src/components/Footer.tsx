"use client";

import { Phone, Mail, MapPin, Send } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import logoSrc from "../assets/gw-logo.jpeg";
import { categories } from "../lib/products";

export function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src={logoSrc} alt="G&W Agro Impex" className="h-12 w-auto bg-white rounded p-1" />
            <span className="font-heading font-bold text-lg text-white">G&amp;W Agro Impex</span>
          </div>
          <p className="text-sm leading-relaxed mb-4">
            Exporting premium tractors and agriculture machinery to farms and dealers around the
            world.
          </p>
        </div>
        <div>
          <h4 className="text-white font-heading text-lg mb-5">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-accent">
                Home
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-accent">
                Our Products
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-heading text-lg mb-5">Categories</h4>
          <ul className="space-y-2 text-sm">
            {categories.map((cat) => (
              <li key={cat}>
                <Link href="/products" className="hover:text-accent transition-colors">
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-heading text-lg mb-5">Contact</h4>
          <ul className="space-y-3 text-sm mb-4">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-accent" /> +91 9172521536
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-accent" /> admin@gwagroimpex.com
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="text-accent mt-1" /> Amdabad( Shirur), India
            </li>
          </ul>
          <form onSubmit={(e) => e.preventDefault()} className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-white/10 border border-white/15 px-3 py-2 text-sm rounded-l-md focus:outline-none focus:border-primary"
            />
            <button
              className="bg-primary px-3 rounded-r-md hover:bg-primary/90 transition-all"
              aria-label="Subscribe"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between text-xs gap-2">
          <p>
            © {new Date().getFullYear()} G&amp;W Agro Impex Private Limited. All rights reserved.
          </p>
          <p>Terms of Use | Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}
