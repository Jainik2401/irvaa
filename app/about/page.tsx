import type { Metadata } from "next";
import Image from "next/image";
import { BrainCircuit, GlobeNet, Launch } from "@/components/art/illustrations";
import { Cards, Cta, Duo, Heading } from "@/components/ui";
import { aboutPage } from "@/lib/content/about";

export const metadata: Metadata = { title: "About", description: aboutPage.hero.description };

export default function AboutPage() {
  const { hero, highlights, mission, vision, stats, cta } = aboutPage;
  return (
    <>
      <Duo art={<BrainCircuit />}>
        <Heading as="h1" eyebrow={hero.badge}>About <em>IRVAA</em></Heading>
        <p className="lead reveal">{hero.description}</p>
      </Duo>

      <section className="tight">
        <div className="full two-up">
          <Cards items={highlights.map((h) => ({ ...h, tag: h.tags.join(" ") }))} />
        </div>
      </section>

      {[
        { ...mission, word: "Mission", art: <Launch />, flip: true },
        { ...vision, word: "Vision", art: <GlobeNet />, flip: false },
      ].map((s) => (
        <Duo key={s.word} flip={s.flip} art={s.art}>
          <Heading eyebrow={s.badge}>Our <em>{s.word}</em></Heading>
          {s.paragraphs.map((t) => <p key={t} className="lead small reveal">{t}</p>)}
          <Image className="shot reveal" {...s.image} sizes="(min-width: 960px) 520px, 100vw" />
        </Duo>
      ))}

      <section className="tight">
        <div className="full stats">
          {stats.map((s) => (
            <div key={s.label} className="panel stat reveal">
              <b data-count={`${s.value}${s.suffix ?? ""}`}>{s.value}{s.suffix}</b>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Cta title={cta.title} description={cta.description} primary={cta.action} />
    </>
  );
}
