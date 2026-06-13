"use client";

import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { formatPhoneLink } from "@/lib/utils";

export function StickyCallButton() {
  return (
    <a
      href={formatPhoneLink(SITE_CONFIG.phone)}
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-2 bg-elite-red py-3.5 text-base font-bold text-white shadow-[0_-4px_20px_rgba(0,0,0,0.15)] md:hidden"
      aria-label={`Call ${SITE_CONFIG.name}`}
    >
      <Phone className="h-5 w-5" />
      Call Now — {SITE_CONFIG.phoneDisplay}
    </a>
  );
}
