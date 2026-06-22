import type { LucideIcon } from "lucide-react";

export function ServiceCard({
  title,
  image,
  Icon,
}: {
  title: string;
  image: string;
  Icon: LucideIcon;
}) {
  return (
    <div className="group relative">
      <div className="aspect-[3/4] overflow-hidden rounded-lg bg-muted">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="absolute -bottom-4 left-4 w-12 h-12 grid place-items-center rounded-full bg-primary text-white shadow-lg">
        <Icon size={22} />
      </div>
      <div className="mt-6">
        <h3 className="font-heading text-xl font-semibold mb-2">{title}</h3>
        <a href="#" className="text-primary text-sm font-medium hover:text-accent transition-all">
          Read More →
        </a>
      </div>
    </div>
  );
}
