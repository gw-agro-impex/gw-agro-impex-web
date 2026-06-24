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

      {/* Tooltip — slides in from the right on hover */}
      <span className="absolute right-16 whitespace-nowrap bg-dark text-white text-xs font-semibold px-3 py-1.5 rounded-md pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
        Chat with us
        {/* Arrow */}
        <span className="absolute right-[-5px] top-1/2 -translate-y-1/2 border-4 border-transparent border-l-dark" />
      </span>
    </a>
  );
}
