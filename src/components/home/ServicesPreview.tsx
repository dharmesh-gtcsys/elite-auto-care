"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CalendarCheck,
  CircleDot,
  Clock,
  Gem,
  Hammer,
  Paintbrush,
  Settings,
  Snowflake,
  Sparkles,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  Settings,
  Paintbrush,
  Hammer,
  Snowflake,
  Sparkles,
  Target,
  CircleDot,
  CalendarCheck,
  Gem,
  AlertTriangle,
  Clock,
};

export function ServicesPreview() {
  return (
    <section className="bg-elite-silver/5 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold text-elite-navy md:text-4xl">
            Our <span className="text-elite-red">Services</span>
          </h2>
          <p className="mx-auto max-w-2xl text-elite-silver-dark">
            Complete auto solutions for every car in Iskon, Ahmedabad — from routine maintenance to
            premium body work and precision wheel care.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Wrench;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-elite-red/10">
                      <Icon className="h-6 w-6 text-elite-red" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link
                      href={`/services#${service.slug}`}
                      className="text-sm font-semibold text-elite-red hover:underline"
                    >
                      Learn more →
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" asChild>
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
