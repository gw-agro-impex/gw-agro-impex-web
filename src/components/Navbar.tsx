import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Tractor, Search, ShoppingCart, Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Tractor className="text-primary" size={28} />
          <span className="font-display font-bold text-xl tracking-wide">AgriForce Tractors</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <Link key={l.to} to={l.to} className="font-medium text-foreground hover:text-primary transition-all duration-200" activeProps={{ className: "text-primary" }} activeOptions={{ exact: l.to === "/" }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-4 text-foreground/70">
          <button aria-label="Search" className="hover:text-primary transition-all"><Search size={20} /></button>
          <button aria-label="Cart" className="hover:text-primary transition-all"><ShoppingCart size={20} /></button>
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-4 py-4 flex flex-col gap-3">
            {links.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2 font-medium" activeProps={{ className: "text-primary" }} activeOptions={{ exact: l.to === "/" }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
