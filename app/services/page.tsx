import type { Metadata } from "next";
import { AiChip } from "@/components/art/illustrations";
import { Duo, Heading } from "@/components/ui";
import { serviceModules, servicesPage } from "@/lib/content/services";

export const metadata: Metadata = { title: "Our Service", description: servicesPage.hero.description };

export default function ServicesPage() {
  return (
    <>
      <Duo art={<AiChip />}>
        <Heading as="h1" eyebrow={servicesPage.hero.badge}>The Future of <span className="nowrap">E-commerce</span> <em>Starts Here</em></Heading>
        <p className="lead reveal">{servicesPage.hero.description}</p>
      </Duo>

      <section className="tight" aria-label="Platform modules">
        <ol className="full cards">
          {serviceModules.map(({ icon: Icon, title, features }, i) => (
            <li key={title} className="panel card reveal">
              <span className="card-icon"><Icon aria-hidden="true" /></span>
              <small>Module {String(i + 1).padStart(2, "0")}</small>
              <h3>{title}</h3>
              <ul className="ticks">{features.map((f) => <li key={f}>{f}</li>)}</ul>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
