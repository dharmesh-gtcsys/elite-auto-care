import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HOME_FAQS } from "@/data/content";

export function FAQSection() {
  return (
    <section className="bg-elite-silver/5 py-16 md:py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="mb-10 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold text-elite-navy md:text-4xl">
            Frequently Asked <span className="text-elite-red">Questions</span>
          </h2>
          <p className="text-elite-silver-dark">
            Common questions about car service and repair in Iskon, Ahmedabad.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {HOME_FAQS.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
