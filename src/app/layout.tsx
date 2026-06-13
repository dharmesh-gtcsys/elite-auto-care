import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@/components/analytics/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LeadGenFeatures } from "@/components/lead-gen/LeadGenFeatures";
import { PRIMARY_KEYWORDS, SITE_CONFIG } from "@/lib/constants";
import {
  JsonLd,
  buildMetadata,
  faqSchema,
  localBusinessSchema,
  reviewSchema,
  webSiteSchema,
} from "@/lib/seo";
import { HOME_FAQS } from "@/data/content";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = buildMetadata({
  title: "Elite Auto Care — Premium Car Garage in Iskon, Ahmedabad",
  description: SITE_CONFIG.description,
  path: "/",
  keywords: [...PRIMARY_KEYWORDS],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <head>
        <JsonLd
          data={[localBusinessSchema(), webSiteSchema(), faqSchema(HOME_FAQS), reviewSchema()]}
        />
      </head>
      <body className="min-h-full flex flex-col pb-16 md:pb-0">
        <Analytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <LeadGenFeatures />
      </body>
    </html>
  );
}
