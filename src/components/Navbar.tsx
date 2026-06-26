"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Phone, Mail } from "lucide-react";
import logoSrc from "../assets/gw-logo.jpeg";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Products" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Top contact bar */}
      <div className="bg-dark text-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-xs">
          <p className="font-heading tracking-widest text-white/50 uppercase text-[10px]">
            G&amp;W Agro Impex Pvt. Ltd.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="tel:+919172521536"
              className="flex items-center gap-1.5 text-white/70 hover:text-accent transition-colors duration-200"
            >
              <Phone size={11} className="text-accent shrink-0" />
              +91 9172521536
            </a>
            <a
              href="mailto:admin@gwagroimpex.com"
              className="flex items-center gap-1.5 text-white/70 hover:text-accent transition-colors duration-200"
            >
              <Mail size={11} className="text-accent shrink-0" />
              admin@gwagroimpex.com
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src={logoSrc} alt="G&W Agro Impex" className="h-12 w-auto" />
          <div className="hidden sm:block leading-tight">
            <span className="block font-heading font-bold text-lg text-primary">
              G&amp;W Agro Impex
            </span>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-medium transition-all duration-200 ${
                isActive(l.href) ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="hidden lg:inline-flex bg-primary text-white font-medium px-5 py-2.5 rounded-md hover:bg-primary/90 transition-all"
        >
          Get a Quote
        </Link>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-4 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`py-3 font-medium ${
                  isActive(l.href) ? "text-primary" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 bg-primary text-white font-medium px-5 py-2.5 rounded-md text-center hover:bg-primary/90 transition-all"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
      </div>
    </header>
  );
}
