import Link from "next/link";
import { MapPin } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { SERVICE_AREAS, SERVICES, SITE_CONFIG } from "@/lib/constants";
import { JsonLd, breadcrumbSchema, buildMetadata, localBusinessSchema } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Props = {
  params: Promise<{ city: string }>;
};

const locationData: Record<
  string,
  { name: string; title: string; description: string; keywords: string[] }
> = {
  ahmedabad: {
    name: "Ahmedabad",
    title: "Car Garage & Auto Service in Ahmedabad, Gujarat",
    description:
      "Elite Auto Care — Ahmedabad's premium car garage in Iskon. Car service, repair, wheel alignment, AC repair, body paint & detailing. 24/7 service. Call +91 92658 75300.",
    keywords: [
      "car garage ahmedabad",
      "car service ahmedabad",
      "car repair ahmedabad",
      "wheel alignment ahmedabad",
      "car ac repair ahmedabad",
    ],
  },
  iskon: {
    name: "Iskon",
    title: "Car Garage Iskon Ahmedabad — Premium Auto Service",
    description:
      "Elite Auto Care in Iskon, Ahmedabad. Expert car service, repair, denting, painting, AC repair, wheel alignment & 24/7 emergency assistance. Call +91 92658 75300.",
    keywords: [
      "car garage iskon ahmedabad",
      "car service iskon ahmedabad",
      "car repair iskon ahmedabad",
      "best car garage near iskon ahmedabad",
    ],
  },
  "sg-highway": {
    name: "SG Highway",
    title: "Car Service SG Highway Ahmedabad — Elite Auto Care",
    description:
      "Trusted car garage serving SG Highway, Ahmedabad. Complete car service, repair, AC work, alignment & emergency breakdown assistance near Iskon.",
    keywords: ["car service sg highway ahmedabad", "car garage sg highway", "auto repair sg highway"],
  },
  satellite: {
    name: "Satellite",
    title: "Car Garage Satellite Ahmedabad — Expert Auto Repair",
    description:
      "Premium car service for Satellite, Ahmedabad residents. BMW, Mercedes, Audi & all brands. Wheel alignment, detailing & body paint at Elite Auto Care Iskon.",
    keywords: ["car garage satellite ahmedabad", "car service satellite ahmedabad", "luxury car service ahmedabad"],
  },
  "prahlad-nagar": {
    name: "Prahlad Nagar",
    title: "Car Repair Prahlad Nagar Ahmedabad — Elite Auto Care",
    description:
      "Professional car repair and service for Prahlad Nagar, Ahmedabad. Periodic maintenance, AC repair, denting & 24/7 emergency support from Iskon.",
    keywords: ["car repair prahlad nagar ahmedabad", "car service prahlad nagar"],
  },
  bodakdev: {
    name: "Bodakdev",
    title: "Car Service Bodakdev Ahmedabad — Premium Garage",
    description:
      "Elite Auto Care serves Bodakdev, Ahmedabad with expert car service, wheel balancing, interior cleaning, and luxury car maintenance.",
    keywords: ["car service bodakdev ahmedabad", "car garage bodakdev"],
  },
  jodhpur: {
    name: "Jodhpur",
    title: "Car Garage Jodhpur Ahmedabad — Auto Service Experts",
    description:
      "Complete car garage services for Jodhpur, Ahmedabad. Body & paint, AC repair, wheel alignment, and emergency breakdown assistance.",
    keywords: ["car garage jodhpur ahmedabad", "car repair jodhpur ahmedabad"],
  },
};

export async function generateStaticParams() {
  return [
    { city: "ahmedabad" },
    ...SERVICE_AREAS.map((area) => ({ city: area.slug })),
  ];
}

export async function generateMetadata({ params }: Props) {
  const { city } = await params;
  const location = locationData[city];
  if (!location) return {};

  return buildMetadata({
    title: location.title,
    description: location.description,
    path: `/locations/${city}`,
    keywords: location.keywords,
  });
}

export default async function LocationPage({ params }: Props) {
  const { city } = await params;
  const location = locationData[city];

  if (!location) {
    return null;
  }

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            {
              name: location.name,
              url: `${SITE_CONFIG.url}/locations/${city}`,
            },
          ]),
        ]}
      />

      <section className="bg-elite-navy py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl">
            Car Garage in <span className="text-elite-red">{location.name}</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">{location.description}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-center gap-2 text-elite-silver-dark">
            <MapPin className="h-5 w-5 text-elite-red" />
            <span>{SITE_CONFIG.address.full}</span>
          </div>

          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-elite-navy">
            Services in {location.name}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Card key={service.slug}>
                <CardContent className="p-6">
                  <h3 className="mb-2 font-bold text-elite-navy">{service.title}</h3>
                  <p className="mb-4 text-sm text-elite-silver-dark">{service.description}</p>
                  <Button size="sm" asChild>
                    <Link href={`/services#${service.slug}`}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-elite-silver/20 p-8 md:p-12">
            <h2 className="mb-6 text-center font-serif text-2xl font-bold text-elite-navy">
              Book Car Service in {location.name}
            </h2>
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
