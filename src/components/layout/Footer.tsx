import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FOOTER_LEGAL_LINKS,
  NAV_LINKS,
  SERVICE_AREAS,
  SERVICES,
  SITE_CONFIG,
} from "@/lib/constants";
import { formatPhoneLink, getWhatsAppLink } from "@/lib/utils";
import { Logo } from "@/components/shared/Logo";

export function Footer() {
  return (
    <footer className="bg-elite-navy text-white">
      <div className="container mx-auto grid gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" className="mb-4" />
          <p className="mb-4 text-sm leading-relaxed text-white/70">{SITE_CONFIG.tagline}</p>
          <p className="text-sm text-white/60">Owner: {SITE_CONFIG.owner}</p>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg font-bold text-elite-red">Quick Links</h3>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {FOOTER_LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg font-bold text-elite-red">Our Services</h3>
          <ul className="space-y-2">
            {SERVICES.slice(0, 8).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mb-3 mt-6 font-serif text-sm font-bold text-elite-red">Service Areas</h3>
          <ul className="space-y-1">
            {SERVICE_AREAS.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/locations/${area.slug}`}
                  className="text-xs text-white/60 transition-colors hover:text-white"
                >
                  {area.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg font-bold text-elite-red">Contact Us</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-elite-red" />
              <span>{SITE_CONFIG.address.full}</span>
            </li>
            <li>
              <a
                href={formatPhoneLink(SITE_CONFIG.phone)}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-elite-red" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                WhatsApp Us
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-elite-red" />
                {SITE_CONFIG.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 py-6 text-center text-xs text-white/50 md:flex-row md:text-left">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Premium Car Garage in Iskon, Ahmedabad, Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
