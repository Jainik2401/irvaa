import type { Metadata } from "next";
import { VoiceRobot } from "@/components/art/illustrations";
import { Cta, Heading } from "@/components/ui";
import { faqCta, faqPage, faqs } from "@/lib/content/faq";

export const metadata: Metadata = { title: "FAQ", description: faqPage.description };

export default function FaqPage() {
  return (
    <>
      <section>
        <div className="duo top">
          <div>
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
          <div className="sticky"><VoiceRobot /></div>
        </div>
      </section>
      <Cta {...faqCta} />
    </>
  );
}
