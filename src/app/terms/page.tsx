import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { JsonLd, breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions for using ${SITE_CONFIG.name} website and automotive services in Ahmedabad.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "Terms & Conditions", url: `${SITE_CONFIG.url}/terms` },
        ])}
      />

      <section className="bg-elite-navy py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl font-bold text-white">Terms & Conditions</h1>
          <p className="mt-4 text-white/70">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4 prose prose-neutral">
          <p>
            By accessing {SITE_CONFIG.url} or using services from {SITE_CONFIG.name}, you agree to
            these Terms & Conditions.
          </p>

          <h2>Services</h2>
          <p>
            {SITE_CONFIG.name} provides automotive repair, maintenance, and related services at our
            workshop in Iskon, Ahmedabad. Service estimates are provided after inspection and may
            change if additional issues are discovered.
          </p>

          <h2>Bookings & Inquiries</h2>
          <p>
            Online inquiries and phone/WhatsApp bookings are subject to availability. We will confirm
            appointments and pricing before commencing work.
          </p>

          <h2>Pricing & Payment</h2>
          <p>
            All prices are quoted in Indian Rupees (INR). Payment terms will be communicated at the
            time of service. We strive for transparent pricing with no hidden charges.
          </p>

          <h2>Warranty</h2>
          <p>
            Service warranties apply to specific parts and labor as communicated at the time of
            delivery. Warranty terms vary by service type.
          </p>

          <h2>Liability</h2>
          <p>
            While we take utmost care with every vehicle, {SITE_CONFIG.name} is not liable for
            delays caused by parts availability, unforeseen mechanical issues, or events beyond our
            reasonable control.
          </p>

          <h2>Website Use</h2>
          <p>
            Website content is for informational purposes. We reserve the right to update content,
            pricing, and these terms without prior notice.
          </p>

          <h2>Governing Law</h2>
          <p>
            These terms are governed by the laws of India. Disputes shall be subject to the
            jurisdiction of courts in Ahmedabad, Gujarat.
          </p>

          <h2>Contact</h2>
          <p>
            {SITE_CONFIG.name} — {SITE_CONFIG.address.full}
            <br />
            Phone: {SITE_CONFIG.phoneDisplay} | Email:{" "}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
