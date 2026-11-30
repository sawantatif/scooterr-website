import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919320225603?text=Hi%20SCOOTERR%2C%20I%27d%20like%20to%20know%20more."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SCOOTERR on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-900/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/30 sm:bottom-7 sm:right-7"
    >
      <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-[#0F172A] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat with us
      </span>
      <MessageCircle aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
    </a>
  );
}
