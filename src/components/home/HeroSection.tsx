"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { formatPhoneLink, getWhatsAppLink } from "@/lib/utils";
import { ServiceBadge247 } from "@/components/shared/ServiceBadge247";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-elite-navy">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-elite-navy-light/30 via-transparent to-transparent" />
      <div className="absolute -left-32 top-0 h-full w-1/2 skew-x-[-12deg] bg-gradient-to-r from-elite-charcoal/80 to-transparent" />

      <div className="container relative mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <ServiceBadge247 size="md" />
              <div className="text-sm text-white/70">
                <p className="font-semibold text-white">{SITE_CONFIG.owner}</p>
                <p>{SITE_CONFIG.phoneDisplay}</p>
              </div>
            </div>

            <h1 className="mb-4 font-serif text-4xl font-bold uppercase leading-tight text-elite-red md:text-5xl lg:text-6xl">
              Elite
              <span className="block text-2xl font-sans font-semibold normal-case tracking-wide text-white md:text-3xl">
                Auto Care
              </span>
            </h1>

            <p className="mb-8 max-w-lg text-lg leading-relaxed text-white/80">
              {SITE_CONFIG.tagline}
            </p>

            <p className="mb-8 text-sm font-medium uppercase tracking-widest text-elite-silver">
              Premium Car Garage in Iskon, Ahmedabad, Gujarat
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild>
                <a href={formatPhoneLink(SITE_CONFIG.phone)}>
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
              <Button variant="whatsapp" size="lg" asChild>
                <a
                  href={getWhatsAppLink("Hi, I'd like to inquire about car service at Elite Auto Care.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Now
                </a>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-elite-navy" asChild>
                <Link href="/contact#inquiry">
                  <Calendar className="h-5 w-5" />
                  Book Service
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-elite-silver/20 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80"
                alt="Premium luxury car service at Elite Auto Care Iskon, Ahmedabad"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-elite-navy/60 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
