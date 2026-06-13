"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/constants";
import { ServiceBadge247 } from "@/components/shared/ServiceBadge247";

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 font-serif text-3xl font-bold text-elite-navy md:text-4xl">
              Why Choose <span className="text-elite-red">Elite Auto Care</span>?
            </h2>
            <p className="mb-8 text-lg text-elite-silver-dark">
              Iskon, Ahmedabad&apos;s trusted premium car garage — where power meets precision and every
              vehicle gets specialist care.
            </p>

            <ul className="space-y-5">
              {WHY_CHOOSE_US.map((item, index) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-elite-red" />
                  <div>
                    <h3 className="font-bold text-elite-navy">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-elite-silver-dark">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl bg-elite-navy p-10 text-center">
            <ServiceBadge247 size="lg" className="mb-6" />
            <h3 className="mb-2 font-serif text-2xl font-bold text-white">
              Always Available
            </h3>
            <p className="max-w-sm text-white/70">
              24/7 emergency car repair and breakdown assistance for Iskon, Ahmedabad and surrounding
              areas. Call us anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
