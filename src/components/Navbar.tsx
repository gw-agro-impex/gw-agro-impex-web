"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, Search, ChevronDown } from "lucide-react";
import { SearchModal } from "./SearchModal";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Our Products" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={`sticky top-0 z-40 transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-sm"}`}>

        {/* Top contact bar */}
        <div className="bg-dark text-white hidden md:block">
          <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between">
            <p className="font-heading tracking-[0.25em] text-white/40 uppercase text-[10px]">
              G&amp;W Agro Impex Pvt. Ltd. — Agricultural Machinery Exporters
            </p>
            <div className="flex items-center divide-x divide-white/10">
              <a
                href="tel:+919172521536"
                className="flex items-center gap-1.5 text-white/60 hover:text-accent transition-colors duration-200 text-[11px] pr-5"
              >
                <Phone size={10} className="text-accent shrink-0" />
                +91 91725 21536
              </a>
              <a
                href="mailto:admin@gwagroimpex.com"
                className="flex items-center gap-1.5 text-white/60 hover:text-accent transition-colors duration-200 text-[11px] pl-5"
              >
                <Mail size={10} className="text-accent shrink-0" />
                admin@gwagroimpex.com
              </a>
            </div>
          </div>
        </div>

        {/* Main nav */}
        <div className="bg-background/95 backdrop-blur-md border-b border-border">
          <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between gap-6">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <img src="/logo.svg" alt="G&W Agro Impex" className="h-14 w-auto" />
              <div className="hidden sm:flex flex-col leading-none">
                <span className="font-heading font-bold text-base text-primary tracking-tight">
                  G&amp;W Agro Impex
                </span>
                <span className="text-[10px] text-muted-foreground tracking-[0.15em] uppercase font-medium">
                  Pvt. Ltd.
                </span>
              </div>
            </Link>

            {/* Desktop nav links */}
            <nav className="hidden lg:flex items-center gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`relative px-3.5 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive(l.href)
                      ? "text-primary bg-primary/8"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {l.label}
                  {isActive(l.href) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Search bar */}
            <div className="hidden lg:flex items-center flex-1 max-w-xs">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search products"
                className="w-full flex items-center gap-2.5 bg-muted border border-border hover:border-primary/30 hover:bg-muted/80 transition-all duration-200 px-3.5 py-2 rounded-lg text-sm text-muted-foreground group"
              >
                <Search size={13} className="shrink-0 group-hover:text-primary transition-colors" />
                <span className="flex-1 text-left text-[13px]">Search products…</span>
                <kbd className="hidden xl:inline-flex items-center gap-0.5 font-mono text-[10px] bg-background border border-border rounded px-1.5 py-0.5 text-muted-foreground/60">
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Mobile controls */}
            <div className="lg:hidden flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
              >
                <Search size={18} />
              </button>
              <button
                onClick={() => setOpen(!open)}
                aria-label="Menu"
                className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {open && (
            <div className="lg:hidden border-t border-border bg-background">
              <nav className="px-4 py-3 flex flex-col">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between px-3 py-3.5 rounded-lg text-sm font-medium border-b border-border/50 last:border-0 transition-colors ${
                      isActive(l.href)
                        ? "text-primary"
                        : "text-foreground/70 hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {l.label}
                    <ChevronDown size={14} className="-rotate-90 text-muted-foreground" />
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
