import { Tractor, Twitter, Facebook, Instagram, Phone, Mail, MapPin, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Tractor className="text-accent" size={28} />
            <span className="font-display font-bold text-xl text-white">AgriForce Tractors</span>
          </div>
          <p className="text-sm leading-relaxed mb-4">We supply high-quality tractors and agricultural machinery globally.</p>
          <div className="flex gap-3">
            {[Twitter, Facebook, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-primary transition-all duration-200">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-display text-lg mb-5">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-accent">About</Link></li>
            <li><Link to="/services" className="hover:text-accent">Services</Link></li>
            <li><Link to="/" className="hover:text-accent">Our Projects</Link></li>
            <li><Link to="/" className="hover:text-accent">Meet the Team</Link></li>
            <li><Link to="/" className="hover:text-accent">Latest News</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-display text-lg mb-5">News</h4>
          <div className="space-y-4 text-sm">
            <div>
              <p className="text-xs text-accent mb-1">July 5, 2024</p>
              <p className="hover:text-accent cursor-pointer">Tractor Export Records Hit New High</p>
            </div>
            <div>
              <p className="text-xs text-accent mb-1">July 5, 2024</p>
              <p className="hover:text-accent cursor-pointer">Smart Farming Solutions for Modern Agriculture</p>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-white font-display text-lg mb-5">Contact</h4>
          <ul className="space-y-3 text-sm mb-4">
            <li className="flex items-center gap-2"><Phone size={14} className="text-accent" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail size={14} className="text-accent" /> info@agriforcetractors.com</li>
            <li className="flex items-start gap-2"><MapPin size={14} className="text-accent mt-1" /> Trade Zone, JNPT Road, Navi Mumbai</li>
          </ul>
          <form onSubmit={e => e.preventDefault()} className="flex">
            <input type="email" placeholder="Your email" className="flex-1 bg-white/10 border border-white/15 px-3 py-2 text-sm rounded-l-md focus:outline-none focus:border-primary" />
            <button className="bg-primary px-3 rounded-r-md hover:bg-primary/90 transition-all" aria-label="Subscribe"><Send size={16} /></button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between text-xs gap-2">
          <p>© {new Date().getFullYear()} AgriForce Tractors. All rights reserved.</p>
          <p>Terms of Use | Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}
