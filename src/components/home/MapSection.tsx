import { MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function MapSection() {
  const embedUrl =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ??
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7344.0!2d72.505!3d23.027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848f8c8c8c8b%3A0x0!2sIskon%2C%20Ahmedabad!5e0!3m2!1sen!2sin!4v1234567890";

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold text-elite-navy md:text-4xl">
            Find Us in <span className="text-elite-red">Iskon, Ahmedabad</span>
          </h2>
          <p className="mx-auto flex max-w-xl items-center justify-center gap-2 text-elite-silver-dark">
            <MapPin className="h-5 w-5 text-elite-red" />
            {SITE_CONFIG.address.full}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-elite-silver/30 shadow-lg">
          <iframe
            src={embedUrl}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`${SITE_CONFIG.name} location map - Iskon, Ahmedabad`}
            className="w-full"
          />
        </div>

        <div className="mt-8 grid gap-6 text-center sm:grid-cols-3">
          <div>
            <h3 className="mb-1 font-bold text-elite-navy">Weekdays</h3>
            <p className="text-sm text-elite-silver-dark">{SITE_CONFIG.hours.weekdays}</p>
          </div>
          <div>
            <h3 className="mb-1 font-bold text-elite-navy">Sunday</h3>
            <p className="text-sm text-elite-silver-dark">{SITE_CONFIG.hours.sunday}</p>
          </div>
          <div>
            <h3 className="mb-1 font-bold text-elite-navy">Emergency</h3>
            <p className="text-sm text-elite-red font-semibold">{SITE_CONFIG.hours.emergency}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
