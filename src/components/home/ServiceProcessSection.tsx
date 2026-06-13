"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, Search, Settings, Truck } from "lucide-react";
import { SERVICE_PROCESS } from "@/lib/constants";

const STEP_ICONS = [ClipboardCheck, Search, Settings, Truck] as const;

export function ServiceProcessSection() {
  return (
    <section className="bg-elite-silver/20 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold text-elite-navy md:text-4xl">
            Our <span className="text-elite-red">Service Process</span>
          </h2>
          <p className="mx-auto max-w-2xl text-elite-silver-dark">
            A simple, transparent workflow designed for premium car care in Iskon, Ahmedabad.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PROCESS.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? Settings;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative rounded-2xl border border-elite-silver/40 bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-elite-navy text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-elite-red">
                  Step {step.step}
                </span>
                <h3 className="mb-2 font-serif text-lg font-bold text-elite-navy">{step.title}</h3>
                <p className="text-sm leading-relaxed text-elite-silver-dark">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
