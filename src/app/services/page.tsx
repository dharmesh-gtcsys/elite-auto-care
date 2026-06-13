import Link from "next/link";
import {
  AlertTriangle,
  CalendarCheck,
  CircleDot,
  Clock,
  Gem,
  Hammer,
  Paintbrush,
  Settings,
  Snowflake,
  Sparkles,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SERVICES_FAQS } from "@/data/content";
import { PRIMARY_KEYWORDS, SERVICES } from "@/lib/constants";
import {
  JsonLd,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  Settings,
  Paintbrush,
  Hammer,
  Snowflake,
  Sparkles,
  Target,
  CircleDot,
  CalendarCheck,
  Gem,
  AlertTriangle,
  Clock,
};

export const metadata = buildMetadata({
  title: "Car Services in Iskon, Ahmedabad — Repair, AC, Alignment & More",
  description:
    "Complete car services in Iskon, Ahmedabad: periodic maintenance, body & paint, AC repair, interior cleaning, wheel alignment & balancing. Book at Elite Auto Care today.",
  path: "/services",
  keywords: [...PRIMARY_KEYWORDS, "auto repair ahmedabad", "car workshop ahmedabad"],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Services", url: `${SITE_CONFIG.url}/services` },
          ]),
          faqSchema(SERVICES_FAQS),
        ]}
      />

      <section className="bg-elite-navy py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4">
            Our Services
          </Badge>
          <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl">
            Premium Car <span className="text-elite-red">Services</span> in Iskon, Ahmedabad
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            From routine car service to precision wheel alignment and premium body work —
            Elite Auto Care is your one-stop auto solution in Iskon, Ahmedabad, Gujarat.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8">
            {SERVICES.map((service) => {
              const Icon = iconMap[service.icon] ?? Wrench;
              return (
                <Card key={service.slug} id={service.slug} className="scroll-mt-24">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-elite-red/10">
                        <Icon className="h-7 w-7 text-elite-red" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{service.title}</CardTitle>
                        <CardDescription className="mt-2 text-base">
                          {service.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {service.keywords.map((kw) => (
                        <Badge key={kw} variant="silver">
                          {kw}
                        </Badge>
                      ))}
                    </div>
                    <Button className="mt-4" asChild>
                      <Link href={`/contact?service=${encodeURIComponent(service.title)}#inquiry`}>
                        Book {service.title}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-elite-silver/5 py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-elite-navy">
            Service <span className="text-elite-red">FAQs</span>
          </h2>
          <Accordion type="single" collapsible>
            {SERVICES_FAQS.map((faq, index) => (
              <AccordionItem key={faq.question} value={`svc-faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-16 md:py-24" id="inquiry">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-elite-navy">
            Book a <span className="text-elite-red">Service</span>
          </h2>
          <Card>
            <CardContent className="p-6">
              <InquiryForm />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
