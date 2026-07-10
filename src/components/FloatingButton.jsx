import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function FloatingButton() {
  return (
    <>
      {/* Call Button */}
      <a
        href="tel:+918130238788"
        className="fixed bottom-28 right-6 z-[999] w-16 h-16 rounded-full bg-[#1877F2] flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300"
      >
        <FaPhoneAlt size={28} color="#fff" />
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918130238788"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[999] w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300"
      >
        <FaWhatsapp size={36} color="#fff" />
      </a>
    </>
  );
}