import { FaWhatsapp } from "react-icons/fa";

export default function WhatsappButton() {

  const phoneNumber = "919876543210";
  const message = "Hello, I am interested in a property consultation.";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-8 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}