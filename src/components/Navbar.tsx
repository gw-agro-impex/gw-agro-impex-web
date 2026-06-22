import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logo from "../assets/gw-logo.asset.json";

const links = [
  { to: "/", label: "Home" },
  // { to: "/services", label: "Services" },
  { to: "/products", label: "Our Products" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo.url} alt="G&W Agro Impex" className="h-12 w-auto" />
          <div className="hidden sm:block leading-tight">
            <span className="block font-heading font-bold text-lg text-primary">
              G&amp;W Agro Impex
            </span>
            {/* <span className="block text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Private Limited</span> */}
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-medium text-foreground hover:text-primary transition-all duration-200"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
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
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 font-medium"
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 bg-primary text-white font-medium px-5 py-2.5 rounded-md text-center hover:bg-primary/90 transition-all"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
