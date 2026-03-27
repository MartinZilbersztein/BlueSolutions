"use client";

import { MessageSquare } from "lucide-react";

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/5491170580326"
      target="_blank"
      rel="noreferrer"
      aria-label="Contact via WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md shadow-black/20 transition-all duration-300 hover:shadow-lg hover:scale-110"
    >
      <MessageSquare className="h-7 w-7" />
    </a>
  );
}
