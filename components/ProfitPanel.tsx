import { profitDashboard, profitInsights } from "@/lib/content/home";

const W = 300, H = 110;
const trend = profitDashboard.trend;
const x = (i: number) => 14 + (i / (trend.length - 1)) * (W - 28);
const y = (v: number) => 8 + (1 - v / 10) * (H - 26);
const line = trend.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.value)}`).join(" ");

/** Profit and loss illustration built from the sample figures. */
export default function ProfitPanel() {
  return (
    <div className="panel engine reveal">
      <h3>Profit &amp; Loss Overview</h3>
      <p className="note">Sample figures</p>
      <div className="kpis">
        {profitDashboard.kpis.map((k) => (
          <div key={k.label}><b>{k.value}</b><span>{k.label} <em className="up">{k.change}</em></span></div>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="trend" role="img" aria-label="Sample profit trend rising from Monday to Sunday">
        <path d={line} pathLength={1} />
        {trend.map((p, i) => (
          <g key={p.day}>
            <circle cx={x(i)} cy={y(p.value)} r="3" />
            <text x={x(i)} y={H - 4}>{p.day}</text>
          </g>
        ))}
      </svg>
      <h3>Profit by Marketplace</h3>
      {profitDashboard.byMarketplace.map((m) => (
        <div key={m.label} className="bar">
          <span>{m.label}</span><b>{m.value}%</b>
          <i style={{ width: `${m.value * 2}%` }} />
        </div>
      ))}
      <div className="kpis three">
        {profitInsights.summary.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
      </div>
    </div>
  );
}
