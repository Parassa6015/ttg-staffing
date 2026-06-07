import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/content";

/** Home — interactive FAQ accordion built from real client copy. */
export function Faq() {
  return (
    <section className="section bg-secondary/40">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Good to know"
            title="Frequently Asked Questions"
            description="Everything you need to know about working with TTG — for employers and job seekers alike."
          />
        </div>
        <div className="lg:col-span-8">
          <Accordion
            type="single"
            collapsible
            defaultValue={FAQS[0]?.id}
            className="rounded-xl border border-border bg-card px-6 shadow-sm"
          >
            {FAQS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
