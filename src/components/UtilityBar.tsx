import { Twitter, Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

export function UtilityBar() {
  return (
    <div className="hidden sm:block bg-muted border-b border-border text-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-2">
        <div className="flex items-center gap-3 text-muted-foreground">
          <a href="#" aria-label="Twitter" className="hover:text-primary transition-all duration-200"><Twitter size={14} /></a>
          <a href="#" aria-label="Facebook" className="hover:text-primary transition-all duration-200"><Facebook size={14} /></a>
          <a href="#" aria-label="Instagram" className="hover:text-primary transition-all duration-200"><Instagram size={14} /></a>
        </div>
        <div className="flex items-center gap-6 text-foreground/80">
          <span className="flex items-center gap-2"><Phone size={14} className="text-primary" /> +91 98765 43210</span>
          <span className="flex items-center gap-2"><Mail size={14} className="text-primary" /> info@agriforcetractors.com</span>
          <span className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> Mumbai, India</span>
        </div>
      </div>
    </div>
  );
}
