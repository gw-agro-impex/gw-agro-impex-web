import { Link } from "@tanstack/react-router";
import { Send } from "lucide-react";

export function ProductCard({
  slug,
  name,
  image,
  shortDesc,
  category,
}: {
  slug: string;
  name: string;
  image: string;
  shortDesc: string;
  category?: string;
}) {
  return (
    <div className="bg-background border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
      <Link
        to="/products/$slug"
        params={{ slug }}
        className="block aspect-[4/3] overflow-hidden bg-muted"
      >
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="p-5 flex flex-col flex-1">
        {category && (
          <span className="text-[11px] tracking-widest uppercase text-accent font-semibold mb-1">
            {category}
          </span>
        )}
        <Link to="/products/$slug" params={{ slug }}>
          <h3 className="font-display text-lg font-semibold mb-2 hover:text-primary transition-colors">
            {name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{shortDesc}</p>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 bg-primary text-white font-medium px-4 py-2.5 rounded-md hover:bg-primary/90 transition-all duration-200 text-sm"
        >
          <Send size={14} /> Send Inquiry
        </Link>
      </div>
    </div>
  );
}
