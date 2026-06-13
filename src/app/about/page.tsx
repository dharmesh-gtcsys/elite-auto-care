import Image from "next/image";
import Link from "next/link";
import { Award, Clock, Shield, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";
import { JsonLd, breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Elite Auto Care — Iskon, Ahmedabad's Premium Car Garage",
  description:
    "Meet Nihar Patel and the Elite Auto Care team. Iskon, Ahmedabad's trusted premium car garage offering 24/7 service, genuine parts, and expert auto care since day one.",
  path: "/about",
  keywords: ["about elite auto care", "car garage ahmedabad", "nihar patel auto care"],
});

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "Every repair meets the highest standards of quality and precision.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Honest diagnostics, transparent pricing, and no unnecessary upsells.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction and safety are our top priorities on every job.",
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "24/7 availability and on-time service delivery you can count on.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "About Us", url: `${SITE_CONFIG.url}/about` },
        ])}
      />

      <section className="bg-elite-navy py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="default" className="mb-4">
            About Us
          </Badge>
          <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl">
            About <span className="text-elite-red">Elite Auto Care</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Iskon, Ahmedabad&apos;s premium car garage — where power, precision, and performance come
            together for every vehicle we service.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/branding-card.png"
                alt="Elite Auto Care branding and business card"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="mb-4 font-serif text-3xl font-bold text-elite-navy">
                Our Story
              </h2>
              <p className="mb-4 leading-relaxed text-elite-silver-dark">
                Founded by <strong>{SITE_CONFIG.owner}</strong>, Elite Auto Care was built
                with a simple vision: bring premium, honest car care to Iskon, Ahmedabad. What started
                as a passion for automobiles has grown into one of the city&apos;s most trusted
                car garages.
              </p>
              <p className="mb-4 leading-relaxed text-elite-silver-dark">
                We specialize in complete auto solutions — from routine car service and AC
                repair to body & paint works, interior cleaning, wheel alignment, and wheel
                balancing. Our team combines years of experience with modern diagnostic
                equipment to deliver factory-grade results.
              </p>
              <p className="leading-relaxed text-elite-silver-dark">
                With 24/7 emergency service, genuine parts, and affordable pricing, Elite Auto
                Care is the go-to destination for car owners who demand the best in Iskon, Ahmedabad,
                Gujarat.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-elite-silver/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center font-serif text-3xl font-bold text-elite-navy">
            Our <span className="text-elite-red">Values</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-elite-silver/20 bg-white p-6 text-center"
              >
                <value.icon className="mx-auto mb-4 h-10 w-10 text-elite-red" />
                <h3 className="mb-2 font-bold text-elite-navy">{value.title}</h3>
                <p className="text-sm text-elite-silver-dark">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 font-serif text-3xl font-bold text-elite-navy">
            Ready to Experience Premium Auto Care?
          </h2>
          <p className="mb-8 text-elite-silver-dark">
            Visit our garage in Iskon, Ahmedabad or book a service online today.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact#inquiry">Book Your Service</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
