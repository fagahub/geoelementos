"use client";

const WHATSAPP_NUMBER = "56964239676";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] ring-1 ring-white/30 transition hover:-translate-y-0.5 hover:bg-[#1FB85A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
    >
      <svg
        viewBox="0 0 32 32"
        width="26"
        height="26"
        aria-hidden="true"
        focusable="false"
        fill="currentColor"
      >
        <path d="M16.1 4.8c-6 0-10.9 4.8-10.9 10.8 0 1.9.5 3.8 1.4 5.5L5 27.2l6.3-1.6c1.6.9 3.5 1.4 5.4 1.4 6 0 10.9-4.8 10.9-10.8S22.1 4.8 16.1 4.8Zm0 20.3c-1.7 0-3.3-.5-4.7-1.4l-.3-.2-3.7.9 1-3.6-.2-.3c-1-1.5-1.6-3.2-1.6-5 0-5 4.1-9.1 9.2-9.1 5.1 0 9.2 4.1 9.2 9.1 0 5-4.1 9.1-9.2 9.1Zm5.3-6.7c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-1 .9-.2.1-.4.1-.7-.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.1 3.2 1.2 3.4c.1.2 2.2 3.5 5.4 4.9.8.3 1.4.6 1.8.7.8.3 1.6.3 2.2.2.7-.1 1.6-.7 1.9-1.4.2-.7.2-1.3.2-1.4 0-.1-.3-.2-.6-.3Z" />
      </svg>
    </a>
  );
}

