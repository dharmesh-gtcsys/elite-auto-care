"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const categories = ["All", ...new Set(GALLERY_IMAGES.map((img) => img.category))];

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              activeCategory === category
                ? "bg-elite-red text-white"
                : "bg-elite-silver/10 text-elite-navy hover:bg-elite-silver/20",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((image, index) => (
          <motion.div
            key={image.src}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 33vw"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-elite-navy/80 via-transparent to-transparent p-4">
              <Badge variant="default">{image.category}</Badge>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}
