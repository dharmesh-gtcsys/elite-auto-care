"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, MessageCircle, Phone } from "lucide-react";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";
import { formatPhoneLink } from "@/lib/utils";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const whatsappUrl = searchParams.get("whatsapp");

  return (
    <section className="flex min-h-[60vh] items-center py-16 md:py-24">
      <div className="container mx-auto max-w-lg px-4 text-center">
        <div className="mb-6 flex justify-center">
          <CheckCircle className="h-20 w-20 text-green-500" />
        </div>
        <h1 className="mb-4 font-serif text-3xl font-bold text-elite-navy md:text-4xl">
          Thank You!
        </h1>
        <p className="mb-2 text-lg text-elite-silver-dark">
          Your inquiry has been submitted successfully.
        </p>
        <p className="mb-8 text-elite-silver-dark">
          Our team at Elite Auto Care will contact you within 30 minutes. For urgent
          assistance, call or WhatsApp us directly.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          {whatsappUrl && (
            <Button variant="whatsapp" size="lg" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Continue on WhatsApp
              </a>
            </Button>
          )}
          <Button variant="secondary" size="lg" asChild>
            <a href={formatPhoneLink(SITE_CONFIG.phone)}>
              <Phone className="h-5 w-5" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </Button>
        </div>

        <Link
          href="/"
          className="mt-8 inline-block text-sm font-semibold text-elite-red hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
    </section>
  );
}

export function ThankYouClient() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-elite-red border-t-transparent" />
        </div>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}
