import { HeroSection } from "@/components/home/HeroSection";
import { TrustSection } from "@/components/home/TrustSection";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ServiceProcessSection } from "@/components/home/ServiceProcessSection";
import { InquirySection } from "@/components/home/InquirySection";
import { MapSection } from "@/components/home/MapSection";
import { FAQSection } from "@/components/home/FAQSection";
import { GoogleBusinessSection } from "@/components/shared/GoogleBusinessSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ServicesPreview />
      <WhyChooseUs />
      <ReviewsSection />
      <GalleryPreview />
      <ServiceProcessSection />
      <InquirySection />
      <MapSection />
      <FAQSection />
      <GoogleBusinessSection />
    </>
  );
}
