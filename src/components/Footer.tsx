import { Twitter, Facebook, Instagram, Phone, Mail, MapPin, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import logo from "../assets/gw-logo.asset.json";

export function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo.url} alt="G&W Agro Impex" className="h-12 w-auto bg-white rounded p-1" />
            <span className="font-heading font-bold text-lg text-white">G&amp;W Agro Impex</span>
          </div>
          <p className="text-sm leading-relaxed mb-4">
            Exporting premium tractors and agriculture machinery to farms and dealers around the
            world.
          </p>
          {/* <div className="flex gap-3">
            {[Twitter, Facebook, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-primary transition-all duration-200">
                <Icon size={16} />
              </a>
            ))}
          </div> */}
        </div>
        <div>
          <h4 className="text-white font-heading text-lg mb-5">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-accent">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-accent">
                Our Products
              </Link>
            </li>
            {/* <li><Link to="/services" className="hover:text-accent">Services</Link></li> */}
            <li>
              <Link to="/contact" className="hover:text-accent">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-heading text-lg mb-5">Categories</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/products" className="hover:text-accent">
                Tractors
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-accent">
                Rotavators
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-accent">
                Ploughs
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-accent">
                Trailers
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-accent">
                Implements
              </Link>
            </li>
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
