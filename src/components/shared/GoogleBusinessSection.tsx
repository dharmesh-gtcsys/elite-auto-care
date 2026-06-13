import Link from "next/link";
import { ExternalLink, Star } from "lucide-react";
import { GOOGLE_BUSINESS, SITE_CONFIG } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function GoogleBusinessSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="rounded-2xl bg-gradient-to-br from-elite-navy to-elite-navy-light p-8 md:p-12">
          <div className="mb-4 flex items-center justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-elite-red text-elite-red" />
            ))}
          </div>
          <h2 className="mb-4 text-center font-serif text-2xl font-bold text-white md:text-3xl">
            Google Business Profile
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-center text-white/70">
            {GOOGLE_BUSINESS.description}
          </p>
          <div className="mb-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button variant="default" asChild>
              <a
                href={SITE_CONFIG.social.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4" />
                View on Google Maps
              </a>
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-elite-navy"
              asChild
            >
              <Link href="/contact#inquiry">Book Service & Leave a Review</Link>
            </Button>
          </div>

          <div className="mx-auto max-w-2xl">
            <Accordion type="single" collapsible className="text-left">
              {GOOGLE_BUSINESS.faqs.map((faq, i) => (
                <AccordionItem key={faq.question} value={`gbp-${i}`} className="border-white/20">
                  <AccordionTrigger className="text-white hover:text-white/90">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-white/70">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <p className="mt-6 text-center text-sm text-white/50">
              {GOOGLE_BUSINESS.reviewStrategy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
