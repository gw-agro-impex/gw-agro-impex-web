"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { InquiryModal } from "./InquiryModal";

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
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState(image);

  return (
    <>
      <div
        onClick={() => router.push(`/products/${slug}`)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            router.push(`/products/${slug}`);
          }
        }}
        role="link"
        tabIndex={0}
        aria-label={`View ${name} details`}
        className="cursor-pointer bg-background border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {/* Product image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={imgSrc}
            alt={`${name}${category ? ` — ${category} for export` : ""}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            loading="lazy"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgSrc("/products/placeholder.svg")}
          />
        </div>

        {/* Card body */}
        <div className="p-5 flex flex-col flex-1">
          {category && (
            <span className="text-[11px] tracking-widest uppercase text-accent font-semibold mb-1">
              {category}
            </span>
          )}
          <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{shortDesc}</p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setModalOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 bg-primary text-white font-medium px-4 py-2.5 rounded-md hover:bg-primary/90 transition-all duration-200 text-sm w-full"
          >
            <Send size={14} /> Send Inquiry
          </button>
        </div>
      </div>
      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        product={{ name, image }}
      />
    </>
  );
}
