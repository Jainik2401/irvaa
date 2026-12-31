import type { Metadata } from "next";
import { VoiceRobot } from "@/components/art/illustrations";
import ContactForm from "@/components/ContactForm";
import { Heading } from "@/components/ui";
import { contactPage } from "@/lib/content/contact";

export const metadata: Metadata = { title: "Contact", description: contactPage.hero.description };

export default function ContactPage() {
  const { hero, form, channels } = contactPage;
  return (
    <section>
      <div className="full">
        <div className="duo">
          <div>
            <Heading as="h1" eyebrow={hero.badge}>Let&apos;s <em>Talk</em></Heading>
            <p className="lead reveal">{hero.description}</p>
          </div>
          <VoiceRobot />
        </div>
        <div className="split top">
          <div className="panel pad reveal">
            <h3>{form.title}</h3>
            <p className="note">{form.description}</p>
            <ContactForm channel="contact" />
          </div>
          <ul className="stack">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="panel point reveal">
                <span className="card-icon"><Icon aria-hidden="true" /></span>
                <h3>{label}</h3>
                <p>{href ? <a href={href}>{value}</a> : value}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
