"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export function WhatsAppWidget({ phoneNumber = "919119755757" }: { phoneNumber?: string }) {
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  const cleanNumber = phoneNumber.replace(/\D/g, "") || "919119755757";
  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    "Hello! I have a question about Amit Dharaniya Global Academy."
  )}`;

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2">
      <div className="flex items-center gap-1.5">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[#00E785] bg-white px-4 py-1.5 text-xs font-medium text-gray-800 shadow-md transition hover:bg-emerald-50"
        >
          Chat with us
        </a>
        <button
          type="button"
          onClick={() => setHidden(true)}
          aria-label="Hide WhatsApp chat button"
          className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-white shadow hover:bg-gray-800"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1fb85a]"
      >
        <MessageCircle className="h-6 w-6 fill-white" />
      </a>
    </div>
  );
}
