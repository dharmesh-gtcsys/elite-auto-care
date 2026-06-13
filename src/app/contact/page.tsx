import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { MapSection } from "@/components/home/MapSection";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/constants";
import { JsonLd, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { formatPhoneLink, getWhatsAppLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Contact Elite Auto Care — Car Garage in Iskon, Ahmedabad",
  description:
    "Contact Elite Auto Care in Iskon, Ahmedabad for car service, repair & maintenance. Call +91 92658 75300, WhatsApp us, or fill our inquiry form for a free quote.",
  path: "/contact",
  keywords: ["contact car garage ahmedabad", "elite auto care phone", "book car service ahmedabad"],
});

function ContactFormWrapper() {
  return <InquiryForm />;
}

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "Contact", url: `${SITE_CONFIG.url}/contact` },
        ])}
      />

      <section className="bg-elite-navy py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="default" className="mb-4">
            Contact Us
          </Badge>
          <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl">
            Get in <span className="text-elite-red">Touch</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Have a question or need a quote? Reach out to Elite Auto Care — Iskon, Ahmedabad&apos;s
            premium car garage. We respond within 30 minutes.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-6">
              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <Phone className="mt-1 h-6 w-6 shrink-0 text-elite-red" />
                  <div>
                    <h2 className="font-bold text-elite-navy">Phone</h2>
                    <a
                      href={formatPhoneLink(SITE_CONFIG.phone)}
                      className="text-elite-red hover:underline"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    <p className="mt-1 text-sm text-elite-silver-dark">24/7 available</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <Mail className="mt-1 h-6 w-6 shrink-0 text-elite-red" />
                  <div>
                    <h2 className="font-bold text-elite-navy">Email</h2>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-elite-red hover:underline"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <MapPin className="mt-1 h-6 w-6 shrink-0 text-elite-red" />
                  <div>
                    <h2 className="font-bold text-elite-navy">Address</h2>
                    <p className="text-elite-silver-dark">{SITE_CONFIG.address.full}</p>
                  </div>
                </CardContent>
              </Card>

              <a
                href={getWhatsAppLink("Hi Elite Auto Care, I'd like to get in touch.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 font-semibold text-white transition-colors hover:bg-[#1da851]"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="lg:col-span-2" id="inquiry">
              <Card className="shadow-lg">
                <CardContent className="p-6 md:p-8">
                  <h2 className="mb-2 font-serif text-2xl font-bold text-elite-navy">
                    Service Booking Form
                  </h2>
                  <p className="mb-6 text-elite-silver-dark">
                    Fill out the form below and we&apos;ll get back to you shortly.
                  </p>
                  <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-elite-silver/20" />}>
                    <ContactFormWrapper />
                  </Suspense>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <MapSection />
    </>
  );
}
