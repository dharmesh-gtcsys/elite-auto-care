import { ThankYouClient } from "@/components/thank-you/ThankYouClient";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Thank You — Inquiry Submitted",
  description: "Your inquiry has been submitted to Elite Auto Care. We will contact you shortly.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return <ThankYouClient />;
}
