"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/content";
import { Card, CardContent } from "@/components/ui/card";

export function ReviewsSection() {
  return (
    <section className="bg-elite-navy py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold text-white md:text-4xl">
            What Our <span className="text-elite-red">Customers</span> Say
          </h2>
          <p className="text-white/70">
            Trusted by car owners across Iskon, Ahmedabad for honest, premium auto care.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full border-white/10 bg-white/5 backdrop-blur">
                <CardContent className="p-6">
                  <div className="mb-3 flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-elite-red text-elite-red" />
                    ))}
                  </div>
                  <p className="mb-4 leading-relaxed text-white/90">
                    &ldquo;{testimonial.review}&rdquo;
                  </p>
                  <div>
                    <p className="font-bold text-white">{testimonial.name}</p>
                    {testimonial.vehicle && (
                      <p className="text-sm text-white/60">{testimonial.vehicle}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
