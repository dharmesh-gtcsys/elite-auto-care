"use client";

import { useEffect, useState } from "react";
import { MessageSquarePlus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InquiryForm } from "@/components/forms/InquiryForm";

export function QuickInquiryPopup() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem("quick-inquiry-dismissed");
      if (!dismissed && !shown) {
        setOpen(true);
        setShown(true);
      }
    }, 15000);

    return () => clearTimeout(timer);
  }, [shown]);

  function handleOpenChange(value: boolean) {
    setOpen(value);
    if (!value) {
      sessionStorage.setItem("quick-inquiry-dismissed", "true");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-36 right-4 z-40 hidden items-center gap-2 rounded-full bg-elite-navy px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 md:bottom-6 md:flex md:right-24"
        aria-label="Quick inquiry"
      >
        <MessageSquarePlus className="h-4 w-4" />
        Quick Inquiry
      </button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Get a Free Quote</DialogTitle>
            <DialogDescription>
              Fill in your details and our team will contact you shortly.
            </DialogDescription>
          </DialogHeader>
          <InquiryForm variant="compact" />
        </DialogContent>
      </Dialog>
    </>
  );
}
