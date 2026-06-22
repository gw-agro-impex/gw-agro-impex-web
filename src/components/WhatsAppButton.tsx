import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/+919172521536"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-whatsapp text-white rounded-full shadow-lg px-4 py-3 hover:scale-105 transition-all duration-200"
    >
      <FaWhatsapp size={22} />
      {/* <span className="hidden sm:inline text-sm font-medium">Need Help? Chat with us</span> */}
    </a>
  );
}
