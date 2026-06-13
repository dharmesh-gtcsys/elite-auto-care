import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { JsonLd, breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}. Learn how we collect, use, and protect your personal information.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "Privacy Policy", url: `${SITE_CONFIG.url}/privacy` },
        ])}
      />

      <section className="bg-elite-navy py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl font-bold text-white">Privacy Policy</h1>
          <p className="mt-4 text-white/70">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4 prose prose-neutral">
          <p>
            {SITE_CONFIG.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) operates the website{" "}
            <Link href="/">{SITE_CONFIG.url}</Link> and provides automotive services in Iskon, Ahmedabad.
            This Privacy Policy explains how we collect, use, and safeguard your information.
          </p>

          <h2>Information We Collect</h2>
          <ul>
            <li>Contact details: name, phone number, email address</li>
            <li>Vehicle information: brand, model, service requirements</li>
            <li>Inquiry messages and preferred service dates</li>
            <li>Website usage data via cookies and analytics (GA4/GTM)</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <ul>
            <li>Respond to service inquiries and booking requests</li>
            <li>Send confirmation emails and service updates</li>
            <li>Improve our website and customer experience</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>Data Storage & Security</h2>
          <p>
            Inquiry data is stored securely in our PostgreSQL database. We use industry-standard
            measures to protect your information and do not sell personal data to third parties.
          </p>

          <h2>Third-Party Services</h2>
          <p>
            We use Google Analytics, Google Tag Manager, Google Maps, WhatsApp, and email services
            (SMTP) that may process data according to their own privacy policies.
          </p>

          <h2>Your Rights</h2>
          <p>
            You may request access, correction, or deletion of your personal data by contacting us
            at{" "}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> or{" "}
            {SITE_CONFIG.phoneDisplay}.
          </p>

          <h2>Contact Us</h2>
          <p>
            {SITE_CONFIG.name}
            <br />
            {SITE_CONFIG.address.full}
            <br />
            Phone: {SITE_CONFIG.phoneDisplay}
            <br />
            Email: {SITE_CONFIG.email}
          </p>
        </div>
      </section>
    </>
  );
}
