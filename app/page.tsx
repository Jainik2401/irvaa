import Link from "next/link";
import AiHead from "@/components/art/AiHead";
import { AiChip, AnalystBot, BrainCircuit, ListingForge, TangleToFlow, VoiceRobot } from "@/components/art/illustrations";
import PlatformTabs from "@/components/PlatformTabs";
import ProfitPanel from "@/components/ProfitPanel";
import { Cards, Cta, Duo, Heading } from "@/components/ui";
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
      <section id="home" className="hero">
        <div className="duo">
          <div>
            <p className="badge rise"><i />{hero.badge}</p>
            <h1>
              {hero.title.split(" ").map((word, i) => (
                <span key={i} className={`word${i === 0 ? " grad" : ""}`} style={{ animationDelay: `${0.15 + i * 0.07}s` }}>{word} </span>
              ))}
            </h1>
            <p className="lead rise late">{hero.description}</p>
            <div className="actions rise late">
              <Link className="btn primary magnetic" href={primaryCta.href}>{primaryCta.label} →</Link>
              <a className="btn magnetic" href="#platform">Explore platform</a>
            </div>
          </div>
          <AiHead />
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

      <Duo id="about" art={<BrainCircuit />}>
        <Heading>Automate Everything. <em>Scale Everywhere.</em></Heading>
        <p className="lead reveal">{about.description}</p>
      </Duo>
      <section className="tight">
        <div className="full"><Cards items={about.pillars} /></div>
      </section>

      <section id="features">
        <div className="full">
          <div className="duo flip">
            <div>
              <Heading>The Future of <span className="nowrap">E-commerce</span> <em>Starts Here</em></Heading>
              <p className="lead reveal">{featuresIntro}</p>
            </div>
            <ListingForge />
          </div>
          <Cards items={features} />
        </div>
      </section>

      <Duo id="platform" art={<AiChip />}>
        <Heading>Everything Connected. <em>Everything Automated.</em></Heading>
        <PlatformTabs />
      </Duo>

      <section className="tight">
        <div className="full stats">
          {highlightStats.map((s) => (
            <div key={s.title} className="panel stat reveal">
              <b data-count={s.value}>{s.value}</b><h3>{s.title}</h3><p>{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="full center">
          <Heading>Connect. Automate. <em>Accelerate.</em></Heading>
          <ol className="steps reveal">
            {processSteps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.description}</p></li>)}
          </ol>
        </div>
      </section>

      <section>
        <div className="full">
          <div className="duo">
            <div>
              <Heading eyebrow={comparison.badge}>Work Smarter, <em>Not Harder</em></Heading>
              <p className="lead reveal">{comparison.description}</p>
              <p className="actions reveal"><Link className="btn magnetic" href={comparison.cta.href}>{comparison.cta.label} →</Link></p>
            </div>
            <TangleToFlow />
          </div>
          <div className="versus">
            {[comparison.without, comparison.with].map((side) => (
              <div key={side.label} className={`panel card reveal ${side === comparison.with ? "good" : "bad"}`}>
                <h3>{side.label}</h3>
                <ul>{side.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Duo art={<div><AnalystBot /><ProfitPanel /></div>}>
        <Heading eyebrow="Powered by AI">Track Your <em>Profit &amp; Loss</em> with Complete Clarity</Heading>
        <p className="lead reveal">{profitInsights.description}</p>
        <div className="stack">
          {profitInsights.points.map(({ icon: Icon, title, description }) => (
            <div key={title} className="panel point reveal">
              <span className="card-icon"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3><p>{description}</p>
            </div>
          ))}
        </div>
      </Duo>

      <Duo id="voice" flip art={<div className="sticky"><VoiceRobot /></div>}>
        <Heading eyebrow="Neural Speech & LLM Powered">Talk to Your Operations. <em>Automate at Voice Speed.</em></Heading>
        <p className="lead reveal">{voiceIntro}</p>
        <VoiceEngine />
      </Duo>

      <section>
        <div className="full center">
          <Heading eyebrow={voiceArchitecture.label}>{voiceArchitecture.title}</Heading>
          <p className="lead reveal">{voiceArchitecture.description}</p>
          <ol className="steps reveal">
            {voiceArchitecture.steps.map(({ icon: Icon, title, description, tags }) => (
              <li key={title}>
                <Icon className="step-icon" aria-hidden="true" />
                <h3>{title}</h3><p>{description}</p>
                <ul className="tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
          <div className="kpis four reveal">
            {voiceArchitecture.metrics.map((m) => <div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>)}
          </div>
        </div>
      </section>

      <Cta {...cta} />
    </>
  );
}
