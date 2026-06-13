"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function GalleryPreview() {
  const previewImages = GALLERY_IMAGES.slice(0, 4);

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="mb-4 font-serif text-3xl font-bold text-elite-navy md:text-4xl">
              Our <span className="text-elite-red">Work</span>
            </h2>
            <p className="max-w-xl text-elite-silver-dark">
              See the quality and precision behind every service at our Iskon, Ahmedabad garage.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/gallery">View Full Gallery</Link>
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {previewImages.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, 25vw"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-elite-navy/80 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-sm font-semibold text-white">{image.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
