import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Heading } from "@/components/ui";
import { contactPage } from "@/lib/content/contact";

export const metadata: Metadata = { title: "Contact", description: contactPage.hero.description };

export default function ContactPage() {
  const { hero, form, channels } = contactPage;
  return (
    <section data-shape="sense" data-x="0.5" data-alpha="0.14">
      <div className="full">
        <Heading as="h1" eyebrow={hero.badge}>Let&apos;s <em>Talk</em></Heading>
        <p className="lead reveal">{hero.description}</p>
        <div className="split top">
          <div className="panel pad reveal">
            <h3>{form.title}</h3>
            <p className="note">{form.description}</p>
            <ContactForm channel="contact" />
          </div>
          <ul className="stack">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="panel point reveal">
                <Icon className="card-icon" aria-hidden="true" />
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
