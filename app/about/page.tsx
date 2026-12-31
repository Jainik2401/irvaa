import type { Metadata } from "next";
import Image from "next/image";
import { Cards, Cta, Heading } from "@/components/ui";
import { aboutPage } from "@/lib/content/about";

export const metadata: Metadata = { title: "About", description: aboutPage.hero.description };

export default function AboutPage() {
  const { hero, highlights, mission, vision, stats, cta } = aboutPage;
  return (
    <>
      <section data-shape="bulb" data-x="0.77">
        <div className="col wide">
          <Heading as="h1" eyebrow={hero.badge}>About <em>IRVAA</em></Heading>
          <p className="lead reveal">{hero.description}</p>
        </div>
      </section>

      <section data-shape="agents" data-x="0.5" data-alpha="0.1">
        <div className="full">
          <div className="cards two">
            {highlights.map(({ icon: Icon, title, description, tags }) => (
              <article key={title} className="panel card reveal">
                <Icon className="card-icon" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
                <span>{tags.join(" ")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {[
        { ...mission, lead: "Our", word: "Mission", shape: "sense" },
        { ...vision, lead: "Our", word: "Vision", shape: "brain" },
      ].map((s) => (
        <section key={s.word} data-shape={s.shape} data-x="0.5" data-alpha="0.1">
          <div className="full split">
            <Image className="reveal" {...s.image} sizes="(min-width: 960px) 520px, 100vw" />
            <div>
              <Heading eyebrow={s.badge}>{s.lead} <em>{s.word}</em></Heading>
              {s.paragraphs.map((t) => <p key={t} className="note reveal">{t}</p>)}
            </div>
          </div>
        </section>
      ))}

      <section className="short" data-shape="network" data-x="0.5" data-alpha="0.14">
        <div className="full">
          <Cards items={stats.map((s) => ({ icon: s.icon, title: `${s.value}${s.suffix ?? ""}`, description: s.label }))} />
        </div>
      </section>

      <Cta title={cta.title} description={cta.description} primary={cta.action} />
    </>
  );
}
