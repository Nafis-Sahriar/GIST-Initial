import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "8801717736849";
  const message =
    "Hello! I would like to know more about the Greenery Institute's 14 day Solar PV and EV Charger flagship program.";
  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center h-12 w-12 md:w-auto md:px-4 bg-brand-forest hover:bg-brand-forest-dark text-brand-white rounded-lg border border-brand-gold/30 shadow-sm transition-colors duration-200"
      aria-label="Chat with us on WhatsApp"
    >
      <div className="flex items-center justify-center gap-2">
        <FaWhatsapp className="w-5 h-5 text-brand-white shrink-0" />
        <span className="hidden md:inline text-sm font-medium whitespace-nowrap">
          WhatsApp Us
        </span>
      </div>
    </a>
  );
}
