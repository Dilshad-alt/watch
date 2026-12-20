"use client";

import { trackWhatsAppChatClick } from "@/lib/analytics";
import { trackMetaWhatsAppActivation } from "@/lib/metaPixel";
import { getBusinessWhatsAppNumber } from "@/lib/ordering";

export default function WhatsAppButton() {
  const phoneNumber = getBusinessWhatsAppNumber();
  if (!phoneNumber) return null;

  const message = encodeURIComponent(
    "Hello DialDaur, I would like to know more about your watches."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        trackWhatsAppChatClick();
        trackMetaWhatsAppActivation({
          buttonLocation: "floating_whatsapp",
        });
      }}
      aria-label="Chat on WhatsApp (+92 314 8529226)"
      title="Chat with DialDaur on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-all duration-300 hover:scale-105 hover:bg-[#1ebe5d] hover:shadow-[0_14px_34px_rgba(37,211,102,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] md:bottom-6 md:right-6 md:h-14 md:w-14"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.35.614 4.645 1.78 6.667L2.667 29.333l6.822-1.789A13.28 13.28 0 0 0 16.004 29.333c7.363 0 13.333-5.97 13.333-13.333S23.367 2.667 16.004 2.667Zm0 24.444a11.06 11.06 0 0 1-5.643-1.547l-.405-.24-4.048 1.061 1.081-3.946-.264-.42A11.06 11.06 0 0 1 4.892 16c0-6.127 4.985-11.111 11.112-11.111 6.126 0 11.111 4.984 11.111 11.111 0 6.126-4.985 11.111-11.111 11.111Zm6.096-8.322c-.334-.167-1.977-.976-2.283-1.087-.306-.112-.529-.167-.752.167-.223.334-.863 1.087-1.058 1.31-.195.223-.39.251-.724.084-.334-.167-1.41-.52-2.686-1.658-.993-.886-1.663-1.98-1.858-2.314-.195-.334-.021-.515.146-.681.15-.15.334-.39.501-.585.167-.195.223-.334.334-.557.112-.223.056-.418-.028-.585-.084-.167-.752-1.811-1.031-2.48-.271-.651-.547-.563-.752-.573-.195-.01-.418-.012-.64-.012-.223 0-.585.084-.891.418-.306.334-1.17 1.143-1.17 2.787 0 1.644 1.198 3.233 1.365 3.456.167.223 2.357 3.599 5.71 5.046.798.345 1.421.551 1.906.705.801.255 1.53.219 2.106.133.643-.096 1.977-.808 2.256-1.588.278-.78.278-1.449.195-1.588-.084-.14-.306-.223-.64-.39Z" />
      </svg>
    </a>
  );
}
