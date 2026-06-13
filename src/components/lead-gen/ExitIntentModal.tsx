"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InquiryForm } from "@/components/forms/InquiryForm";

export function ExitIntentModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("exit-intent-dismissed");
    if (dismissed) return;

    function handleMouseLeave(e: MouseEvent) {
      if (e.clientY <= 0) {
        setOpen(true);
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    }

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  function handleOpenChange(value: boolean) {
    setOpen(value);
    if (!value) {
      sessionStorage.setItem("exit-intent-dismissed", "true");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Wait! Before You Go...</DialogTitle>
          <DialogDescription>
            Get a free car service quote from Iskon, Ahmedabad&apos;s premium auto care specialists.
            Limited same-day slots available!
          </DialogDescription>
        </DialogHeader>
        <InquiryForm variant="compact" />
      </DialogContent>
    </Dialog>
  );
}
