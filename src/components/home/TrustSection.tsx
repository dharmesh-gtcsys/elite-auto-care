"use client";

import { motion } from "framer-motion";
import {
  Award,
  Clock,
  IndianRupee,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { TRUST_ITEMS } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Award,
  ShieldCheck,
  IndianRupee,
  Clock,
};

export function TrustSection() {
  return (
    <section className="border-b border-elite-silver/20 bg-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Award;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center rounded-xl border border-elite-silver/20 bg-elite-silver/5 p-6 text-center"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-elite-red/10">
                  <Icon className="h-7 w-7 text-elite-red" />
                </div>
                <h2 className="mb-2 text-lg font-bold text-elite-navy">{item.title}</h2>
                <p className="text-sm leading-relaxed text-elite-silver-dark">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
