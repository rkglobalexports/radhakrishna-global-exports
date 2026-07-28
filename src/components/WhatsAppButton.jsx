import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
  const phoneNumber = "919391246759";

  const message =
    "Hello RadhaKrishna Global Exports, I'm interested in importing Green Coconuts. Please share more details.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 animate-bounce">
        <FaWhatsapp className="text-white text-4xl" />
      </div>
    </a>
  );
}

export default WhatsAppButton;