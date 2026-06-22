import { Twitter, Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

export function UtilityBar() {
  return (
    <div className="hidden sm:block bg-dark text-white/85 text-xs">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-2">
        <div className="flex items-center gap-3">
          {/* <a href="#" aria-label="Twitter" className="hover:text-accent transition-all duration-200"><Twitter size={14} /></a> */}
          {/* <a href="#" aria-label="Facebook" className="hover:text-accent transition-all duration-200"><Facebook size={14} /></a> */}
          {/* <a href="#" aria-label="Instagram" className="hover:text-accent transition-all duration-200"><Instagram size={14} /></a> */}
        </div>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <Phone size={13} className="text-accent" /> +91 9172521536
          </span>
          <span className="flex items-center gap-2">
            <Mail size={13} className="text-accent" /> admin@gwagroimpex.com
          </span>
          <span className="hidden md:flex items-center gap-2">
            <MapPin size={13} className="text-accent" /> Amdabad( Shirur), India
          </span>
        </div>
      </div>
    </div>
  );
}
