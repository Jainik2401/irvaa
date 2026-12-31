"use client";
import { useState } from "react";
import { voiceEngine, voiceScenarios, type VoiceScenario } from "@/lib/content/voice";

/** Scripted voice demo. Each command makes the robot talk and types out a sample answer. */
export default function VoiceEngine() {
  const [run, setRun] = useState<{ id: number; scenario: VoiceScenario } | null>(null);

  function ask(scenario: VoiceScenario) {
    setRun({ id: Date.now(), scenario }); // a new id restarts the animation
    document.documentElement.classList.add("talking");
    window.setTimeout(() => document.documentElement.classList.remove("talking"), 4000);
  }

  return (
    <div className="panel engine reveal">
      <p className="eyebrow">{voiceEngine.name} {voiceEngine.version} · {voiceEngine.chips.join(" · ")}</p>
      <fieldset>
        <legend>Try voice command:</legend>
        {voiceScenarios.map((s) => (
          <button type="button" key={s.id} className="chip" aria-pressed={run?.scenario.id === s.id} onClick={() => ask(s)}>
            {s.command}
          </button>
        ))}
      </fieldset>
      <div aria-live="polite">
        {run && (
          <div key={run.id} className="plan">
            <ol>
              {[
                ["You", run.scenario.question],
                ["IRVAA AI", run.scenario.answer],
                [run.scenario.card.status, `${run.scenario.card.title}: ${run.scenario.card.detail}`],
                ["Next", run.scenario.card.action],
              ].map(([who, text], i) => (
                <li key={who} style={{ animationDelay: `${0.2 + i * 0.5}s` }}><b>{who}</b><span>{text}</span></li>
              ))}
            </ol>
          </div>
        )}
      </div>
      <p className="small-print">A scripted demo with sample data. No audio is recorded and no live model is connected.</p>
    </div>
  );
}
