import React from "react";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const whatsappNumber = "5583982168062";
  const whatsappMessage = "Olá, gostaria de falar com a Fullô Acessórios!";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      title="Fale Conosco via WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-green-500 p-4 rounded-full shadow-xl hover:bg-green-600 transition duration-300 transform hover:scale-105"
    >
      <MessageCircle className="w-8 h-8 text-white" fill="white" />
    </a>
  );
};

export default WhatsAppButton;
