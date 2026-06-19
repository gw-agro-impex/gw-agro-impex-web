import { Star } from "lucide-react";

export function ProductCard({ name, image, price = "Contact for Price", rating = 5 }: { name: string; image: string; price?: string; rating?: number }) {
  return (
    <div className="bg-background border border-border rounded-lg overflow-hidden hover:shadow-xl transition-all duration-200 group">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img src={image} alt={name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold mb-1">{name}</h3>
        <div className="flex items-center gap-0.5 mb-2 text-accent">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} fill={i < rating ? "currentColor" : "none"} />
          ))}
        </div>
        <p className="text-primary font-semibold">{price}</p>
      </div>
    </div>
  );
}
