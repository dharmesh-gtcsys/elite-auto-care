import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Badge } from "@/components/ui/badge";
import { SITE_CONFIG } from "@/lib/constants";
import { JsonLd, breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery — Car Service & Repair Work in Iskon, Ahmedabad",
  description:
    "View our car service, body paint, wheel alignment, AC repair, and detailing work at Elite Auto Care garage in Iskon, Ahmedabad, Gujarat.",
  path: "/gallery",
  keywords: ["car garage gallery ahmedabad", "auto repair photos", "elite auto care work"],
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "Gallery", url: `${SITE_CONFIG.url}/gallery` },
        ])}
      />

      <section className="bg-elite-navy py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="default" className="mb-4">
            Gallery
          </Badge>
          <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl">
            Our <span className="text-elite-red">Work</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Browse our portfolio of car service, repair, and detailing projects at Elite Auto
            Care, Iskon, Ahmedabad.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
