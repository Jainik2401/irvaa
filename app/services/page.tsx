import type { Metadata } from "next";
import { Heading } from "@/components/ui";
import { serviceModules, servicesPage } from "@/lib/content/services";

export const metadata: Metadata = { title: "Our Service", description: servicesPage.hero.description };

export default function ServicesPage() {
  return (
    <>
      <section data-shape="agents" data-x="0.77">
        <div className="col wide">
          <Heading as="h1" eyebrow={servicesPage.hero.badge}>The Future of E-commerce <em>Starts Here</em></Heading>
          <p className="lead reveal">{servicesPage.hero.description}</p>
        </div>
      </section>

      <section aria-label="Platform modules" data-shape="network" data-x="0.5" data-alpha="0.08">
        <ol className="full cards">
          {serviceModules.map(({ icon: Icon, title, features }, i) => (
            <li key={title} className="panel card reveal">
              <Icon className="card-icon" aria-hidden="true" />
              <span>Module {String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <ul className="ticks">{features.map((f) => <li key={f}>{f}</li>)}</ul>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
