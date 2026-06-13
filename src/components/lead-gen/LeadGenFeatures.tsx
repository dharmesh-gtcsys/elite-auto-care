"use client";

import { usePathname } from "next/navigation";
import { ExitIntentModal } from "@/components/lead-gen/ExitIntentModal";
import { FloatingWhatsApp } from "@/components/lead-gen/FloatingWhatsApp";
import { QuickInquiryPopup } from "@/components/lead-gen/QuickInquiryPopup";
import { StickyCallButton } from "@/components/lead-gen/StickyCallButton";

export function LeadGenFeatures() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <>
      <FloatingWhatsApp />
      <StickyCallButton />
      <QuickInquiryPopup />
      <ExitIntentModal />
    </>
  );
}
