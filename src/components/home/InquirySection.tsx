import { InquiryForm } from "@/components/forms/InquiryForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function InquirySection() {
  return (
    <section className="bg-elite-silver/5 py-16 md:py-24" id="inquiry">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <Card className="border-elite-silver/30 shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="font-serif text-2xl md:text-3xl">
                Book Your <span className="text-elite-red">Service</span>
              </CardTitle>
              <CardDescription className="text-base">
                Get a free quote for car service, repair, or maintenance in Iskon, Ahmedabad. We&apos;ll
                respond within 30 minutes.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <InquiryForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
