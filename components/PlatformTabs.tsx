"use client";
import { Check } from "lucide-react";
import { useState } from "react";
import { platformTabs } from "@/lib/content/home";

export default function PlatformTabs() {
  const [active, setActive] = useState(platformTabs[0]!.id);
  const tab = platformTabs.find((t) => t.id === active)!;

  return (
    <div className="panel engine reveal">
      <fieldset>
        <legend className="sr-only">Workflows</legend>
        {platformTabs.map((t) => (
          <button type="button" key={t.id} className="chip" aria-pressed={active === t.id} onClick={() => setActive(t.id)}>
            {t.label}
          </button>
        ))}
      </fieldset>
      <div key={tab.id} className="rise">
        <h3>{tab.title}</h3>
        <p className="note">{tab.description}</p>
        <ul className="checks">
          {tab.points.map((p) => <li key={p}><Check aria-hidden="true" />{p}</li>)}
        </ul>
        {tab.bars.map((b) => (
          <div key={b.label} className="bar">
            <span>{b.label}</span><b>{b.value}%</b>
            <i style={{ width: `${b.value}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}
