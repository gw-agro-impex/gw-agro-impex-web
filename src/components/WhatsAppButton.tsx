"use client";

import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/+919172521536"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center justify-center w-14 h-14 bg-whatsapp text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
    >
      <FaWhatsapp size={26} className="shrink-0 group-hover:scale-110 transition-transform duration-200" />

      {/* Tooltip — slides in from right on hover */}
      <span className="absolute right-[68px] whitespace-nowrap bg-white text-dark text-xs font-semibold px-4 py-2.5 rounded-2xl pointer-events-none opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-2xl flex items-center gap-2 border border-border">
        <FaWhatsapp size={14} className="text-whatsapp shrink-0" />
        Chat with us
        {/* Arrow — rotated square peeking from right edge */}
        <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-r border-t border-border rotate-45" />
      </span>
    </a>
  );
}
