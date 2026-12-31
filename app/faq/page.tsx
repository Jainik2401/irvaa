import type { Metadata } from "next";
import { Cta, Heading } from "@/components/ui";
import { faqCta, faqPage, faqs } from "@/lib/content/faq";

export const metadata: Metadata = { title: "FAQ", description: faqPage.description };

export default function FaqPage() {
  return (
    <>
      <section data-shape="network" data-x="0.79">
        <div className="col wide">
          <Heading as="h1" eyebrow={faqPage.eyebrow}>Frequently Asked <em>Questions</em></Heading>
          <p className="lead reveal">{faqPage.description}</p>
          <div className="stack">
            {faqs.map((f, i) => (
              <details key={f.question} className="panel reveal" open={i === 0}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Cta {...faqCta} />
    </>
  );
}
