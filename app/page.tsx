import Image from "next/image";
import Link from "next/link";
import PlatformTabs from "@/components/PlatformTabs";
import ProfitPanel from "@/components/ProfitPanel";
import SparkButton from "@/components/SparkButton";
import { Cards, Cta, Heading } from "@/components/ui";
import VoiceEngine from "@/components/VoiceEngine";
import {
  about, comparison, cta, features, featuresIntro, hero, highlightStats, processSteps, profitInsights,
} from "@/lib/content/home";
import { integrations } from "@/lib/content/integrations";
import { voiceArchitecture, voiceIntro } from "@/lib/content/voice";
import { primaryCta } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <section id="home" data-shape="bulb" data-x="0.75">
        <div className="col wide">
          <p className="eyebrow rise">{hero.badge}</p>
          <h1 className="rise hero-title"><em>IRVAA</em>{hero.title.replace(/^IRVAA/, "")}</h1>
          <p className="lead rise">{hero.description}</p>
          <div className="actions rise">
            <Link className="btn primary magnetic" href={primaryCta.href}>{primaryCta.label} →</Link>
            <a className="btn magnetic" href="#platform">Explore platform</a>
            <SparkButton />
          </div>
          <p className="hint rise">Click the bulb to fire it. Drag to turn it.</p>
        </div>
      </section>

      <div className="marquee" aria-label="Integrations">
        <ul>
          {/* Listed twice so the loop has no gap. */}
          {[...integrations, ...integrations].map((m, i) => (
            <li key={i} aria-hidden={i >= integrations.length || undefined}>
              <span style={{ background: m.color, color: m.textColor ?? "#fff" }}>{m.monogram}</span>
              {m.name}
            </li>
          ))}
        </ul>
      </div>

      <section id="about" data-shape="sense" data-x="0.5" data-alpha="0.1">
        <div className="full">
          <Heading>Automate Everything. <em>Scale Everywhere.</em></Heading>
          <p className="lead reveal">{about.description}</p>
          <Cards items={about.pillars} />
        </div>
      </section>

      <section id="features" data-shape="brain" data-x="0.5" data-alpha="0.1">
        <div className="full">
          <Heading>The Future of E-commerce <em>Starts Here</em></Heading>
          <p className="lead reveal">{featuresIntro}</p>
          <Cards items={features} />
        </div>
      </section>

      <section id="platform" data-shape="network" data-x="0.77">
        <div className="col wide">
          <Heading>Everything Connected. <em>Everything Automated.</em></Heading>
          <PlatformTabs />
        </div>
      </section>

      <section data-shape="agents" data-x="0.25">
        <div className="col end">
          <div className="pairs">
            {highlightStats.map((s) => (
              <div key={s.title} className="panel stat reveal">
                <b>{s.value}</b><h3>{s.title}</h3><p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-shape="agents" data-x="0.77">
        <div className="col wide">
          <Heading>Connect. Automate. <em>Accelerate.</em></Heading>
          <ol className="timeline">
            {processSteps.map((s) => (
              <li key={s.title} className="panel reveal"><h3>{s.title}</h3><p>{s.description}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section data-shape="brain" data-x="0.5" data-alpha="0.1">
        <div className="full">
          <Heading eyebrow={comparison.badge}>Work Smarter, <em>Not Harder</em></Heading>
          <p className="lead reveal">{comparison.description}</p>
          <div className="versus">
            {[comparison.without, comparison.with].map((side) => (
              <div key={side.label} className={`panel card reveal ${side === comparison.with ? "good" : "bad"}`}>
                <h3>{side.label}</h3>
                <ul>{side.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <Image {...side.image} sizes="180px" />
              </div>
            ))}
          </div>
          <p className="actions reveal"><Link className="btn" href={comparison.cta.href}>{comparison.cta.label} →</Link></p>
        </div>
      </section>

      <section data-shape="network" data-x="0.25">
        <div className="col wide end">
          <Heading eyebrow="Powered by AI">Track Your <em>Profit &amp; Loss</em> with Complete Clarity</Heading>
          <p className="lead reveal">{profitInsights.description}</p>
          <ProfitPanel />
          <div className="stack after">
            {profitInsights.points.map((p) => (
              <div key={p.title} className="panel point reveal"><h3>{p.title}</h3><p>{p.description}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="voice" data-shape="sense" data-x="0.77">
        <div className="col wide">
          <Heading eyebrow="Neural Speech & LLM Powered">Talk to Your Operations. <em>Automate at Voice Speed.</em></Heading>
          <p className="lead reveal">{voiceIntro}</p>
          <VoiceEngine />
        </div>
      </section>

      <section data-shape="brain" data-x="0.25">
        <div className="col wide end">
          <Heading eyebrow={voiceArchitecture.label}>{voiceArchitecture.title}</Heading>
          <p className="lead reveal">{voiceArchitecture.description}</p>
          <ol className="timeline">
            {voiceArchitecture.steps.map((s) => (
              <li key={s.title} className="panel reveal">
                <h3>{s.title}</h3><p>{s.description}</p>
                <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
          <div className="kpis after reveal">
            {voiceArchitecture.metrics.map((m) => <div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>)}
          </div>
        </div>
      </section>

      <Cta {...cta} />
    </>
  );
}
