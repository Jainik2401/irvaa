import type { ReactNode } from "react";

/*
 * AI line-art illustrations. Classes drive the motion (see globals.css):
 *   ink   - stroke that draws itself when scrolled into view
 *   flow  - dashes that travel along a path (data moving)
 *   float / spin / beat / blink - looping motion
 */

function Art({ label, children, view = "0 0 440 360" }: { label: string; children: ReactNode; view?: string }) {
  return (
    <div className="art reveal">
      <svg viewBox={view} role="img" aria-label={label}>
        <defs>
          <linearGradient id="ai" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="440" y2="360">
            <stop offset="0" style={{ stopColor: "var(--g1)" }} />
            <stop offset=".55" style={{ stopColor: "var(--g2)" }} />
            <stop offset="1" style={{ stopColor: "var(--g3)" }} />
          </linearGradient>
        </defs>
        {children}
      </svg>
    </div>
  );
}

const Ink = ({ d, delay = 0 }: { d: string; delay?: number }) => <path className="ink" d={d} pathLength={1} style={{ animationDelay: `${delay}s` }} />;
const Flow = ({ d, delay = 0 }: { d: string; delay?: number }) => <path className="flow" d={d} pathLength={100} style={{ animationDelay: `${delay}s` }} />;
const Node = ({ x, y, r = 5, delay = 0 }: { x: number; y: number; r?: number; delay?: number }) => <circle className="beat node" cx={x} cy={y} r={r} style={{ animationDelay: `${delay}s` }} />;
const Label = ({ x, y, children }: { x: number; y: number; children: string }) => <text x={x} y={y}>{children}</text>;

/** A brain: folds on the left, circuit board on the right. */
export function BrainCircuit() {
  const traces = ["M225 90H270V62H318", "M225 135H292L318 109H372", "M225 180H352", "M225 225H286L312 251H372", "M225 270H262V302H318"];
  const ends = [[318, 62], [372, 109], [352, 180], [372, 251], [318, 302]];
  return (
    <Art label="Line drawing of a brain, half natural folds and half circuit board">
      <g className="float">
        <Ink d="M215 52C190 30 148 38 138 66C105 62 80 90 90 120C62 134 60 176 86 192C68 218 82 258 116 260C118 296 156 316 184 298C192 316 208 320 215 308Z" />
        <Ink delay={0.3} d="M138 66C142 90 162 96 178 88M90 120C110 108 132 116 136 136M86 192C104 172 132 178 142 196M116 260C120 238 142 228 160 236M184 298C178 278 188 262 208 260M136 136C160 132 176 146 172 166C196 164 210 180 206 198M178 88C174 112 190 124 212 118M142 196C152 214 176 214 188 200M160 236C176 248 198 240 204 226" />
        <Ink delay={0.5} d="M225 46V314" />
        {traces.map((d, i) => <Ink key={d} d={d} delay={0.6 + i * 0.12} />)}
        {traces.map((d, i) => <Flow key={d} d={d} delay={i * 0.4} />)}
        {ends.map(([x, y], i) => <Node key={i} x={x!} y={y!} r={7} delay={i * 0.3} />)}
      </g>
      <circle className="spin dashed" cx="220" cy="180" r="172" />
    </Art>
  );
}

/** The AI core chip wired to the four things it manages. */
export function AiChip() {
  const ways: [string, string, number, number][] = [
    ["M170 150H120V76H92", "Orders", 56, 52],
    ["M270 150H322V76H348", "Listings", 386, 52],
    ["M170 210H120V284H92", "Stock", 56, 326],
    ["M270 210H322V284H348", "Ads", 386, 326],
  ];
  return (
    <Art label="AI chip connected to orders, listings, stock and ads">
      {ways.map(([d, name, x, y], i) => (
        <g key={name}>
          <Ink d={d} delay={i * 0.15} />
          <Flow d={d} delay={i * 0.5} />
          <g className="float" style={{ animationDelay: `${i * 0.6}s` }}>
            <rect className="box" x={x - 40} y={y - 24} width="80" height="48" rx="12" />
            <Label x={x} y={y + 5}>{name}</Label>
          </g>
        </g>
      ))}
      <Ink d="M186 118h68a18 18 0 0 1 18 18v88a18 18 0 0 1-18 18h-68a18 18 0 0 1-18-18v-88a18 18 0 0 1 18-18Z" />
      <Ink delay={0.4} d="M190 118V98M220 118V92M250 118V98M190 242v20M220 242v26M250 242v20M168 140h-18M168 180h-24M168 220h-18M272 140h18M272 180h24M272 220h18" />
      <circle className="spin dashed" cx="220" cy="180" r="42" />
      <circle className="beat glow" cx="220" cy="180" r="30" />
      <Label x={220} y={186}>AI</Label>
    </Art>
  );
}

/** Friendly robot with a headset. Its sound waves speed up while the voice demo runs. */
export function VoiceRobot() {
  return (
    <Art label="Robot assistant speaking through a headset">
      <g className="float">
        <Ink d="M164 92h112c30 0 46 18 46 46v44c0 30-18 48-48 48H166c-30 0-48-18-48-48v-44c0-28 16-46 46-46Z" />
        <Ink delay={0.3} d="M156 128h128c12 0 20 8 20 20v30c0 14-8 22-22 22H158c-14 0-22-8-22-22v-30c0-12 8-20 20-20Z" />
        <g className="blink"><circle className="glow" cx="186" cy="164" r="13" /><circle className="glow" cx="254" cy="164" r="13" /></g>
        <Ink delay={0.5} d="M118 140c-22 0-26 50 0 50M322 140c22 0 26 50 0 50M112 140C112 40 328 40 328 140M104 190c0 30 24 46 66 46" />
        <circle className="node beat" cx="178" cy="236" r="9" />
        <Ink delay={0.7} d="M220 66V46M190 230v22h60v-22M130 338c0-52 34-86 90-86s90 34 90 86M196 290h48M204 310h32" />
        <circle className="beat pink" cx="220" cy="38" r="8" />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} className="wave" style={{ animationDelay: `${i * 0.35}s` }}>
          <path d={`M${74 - i * 24} ${132 - i * 14}q-22 34 0 ${68 + i * 28}`} />
          <path d={`M${366 + i * 24} ${132 - i * 14}q22 34 0 ${68 + i * 28}`} />
        </g>
      ))}
    </Art>
  );
}

/** Robot reading a live dashboard. */
export function AnalystBot() {
  return (
    <Art label="Robot studying a sales dashboard">
      <Ink d="M150 40h254a14 14 0 0 1 14 14v176a14 14 0 0 1-14 14H150a14 14 0 0 1-14-14V54a14 14 0 0 1 14-14Z" />
      <Ink delay={0.2} d="M136 74h282M160 58h4M176 58h4M192 58h4" />
      {[60, 92, 74, 120, 140].map((h, i) => (
        <rect key={i} className="grow" x={164 + i * 30} y={224 - h} width="16" height={h} rx="4" style={{ animationDelay: `${0.4 + i * 0.15}s` }} />
      ))}
      <Ink delay={0.9} d="M320 190l24-34 18 16 36-58M384 112l16-2 1 17" />
      <circle className="spin dashed" cx="344" cy="208" r="20" />
      <g className="float">
        <Ink delay={0.4} d="M52 190h56c16 0 26 10 26 26v14c0 16-10 26-26 26H52c-16 0-26-10-26-26v-14c0-16 10-26 26-26Z" />
        <g className="blink"><circle className="glow" cx="62" cy="222" r="7" /><circle className="glow" cx="100" cy="222" r="7" /></g>
        <Ink delay={0.6} d="M80 190v-20M44 340c0-44 8-76 38-76s40 26 42 50M118 290c30 4 52-12 62-36" />
        <circle className="beat pink" cx="80" cy="164" r="6" />
        <Node x={184} y={248} r={6} />
      </g>
      <Flow d="M180 250C240 320 330 310 390 262" />
    </Art>
  );
}

/** A product photo being scanned and turned into a listing by AI. */
export function ListingForge() {
  return (
    <Art label="AI scanning a product and writing its listing">
      <Ink d="M34 70h150a14 14 0 0 1 14 14v192a14 14 0 0 1-14 14H34a14 14 0 0 1-14-14V84a14 14 0 0 1 14-14Z" />
      <Ink delay={0.3} d="M70 150l40-22 40 22v52l-40 22-40-22ZM70 150l40 22 40-22M110 172v52M46 250h90M46 268h60" />
      <path className="scan" d="M28 100H190" />
      <Flow d="M198 180C228 130 236 130 262 180" />
      <Flow d="M198 200C228 250 236 250 262 200" delay={0.6} />
      <g className="beat"><path className="glow" d="M230 156l7 18 18 7-18 7-7 18-7-18-18-7 18-7Z" /></g>
      <Ink delay={0.5} d="M276 58h134a14 14 0 0 1 14 14v216a14 14 0 0 1-14 14H276a14 14 0 0 1-14-14V72a14 14 0 0 1 14-14Z" />
      {[94, 118, 168, 190, 212, 234].map((y, i) => <path key={y} className="type" pathLength={1} style={{ animationDelay: `${0.8 + i * 0.3}s` }} d={`M284 ${y}h${[110, 76, 116, 98, 108, 64][i]}`} />)}
      <Ink delay={1.4} d="M284 262h60a8 8 0 0 1 0 22h-60a8 8 0 0 1 0-22Z" />
    </Art>
  );
}

/** A globe of connected markets. */
export function GlobeNet() {
  return (
    <Art label="Globe with connections between markets">
      <circle className="ink" cx="220" cy="180" r="128" pathLength={1} />
      <Ink delay={0.2} d="M92 180h256M108 118h224M108 242h224" />
      {[34, 84].map((rx) => <ellipse key={rx} className="ink" cx="220" cy="180" rx={rx} ry="128" pathLength={1} />)}
      {["M136 118Q200 20 306 142", "M136 118Q130 260 262 260", "M306 142Q380 250 262 260"].map((d, i) => <Flow key={d} d={d} delay={i * 0.5} />)}
      <Node x={136} y={118} r={8} /><Node x={306} y={142} r={8} delay={0.4} /><Node x={262} y={260} r={8} delay={0.8} />
      <g className="spin"><circle className="dashed" cx="220" cy="180" r="166" /><circle className="glow" cx="386" cy="180" r="8" /></g>
    </Art>
  );
}

/** A rocket leaving a launch ring: the mission. */
export function Launch() {
  return (
    <Art label="Rocket launching from a ring of data">
      <g className="float">
        <Ink d="M220 30c44 34 56 100 40 176h-80c-16-76-4-142 40-176Z" />
        <Ink delay={0.3} d="M180 160l-42 46v42l46-28M260 160l42 46v42l-46-28M196 206v22h48v-22" />
        <circle className="ink" cx="220" cy="112" r="22" pathLength={1} />
        <circle className="beat glow" cx="220" cy="112" r="9" />
        {[206, 220, 234].map((x, i) => <Flow key={x} d={`M${x} 236v${i === 1 ? 80 : 52}`} delay={i * 0.2} />)}
      </g>
      <ellipse className="ink" cx="220" cy="312" rx="150" ry="28" pathLength={1} />
      <ellipse className="dashed" cx="220" cy="312" rx="190" ry="40" />
      <Node x={90} y={96} /><Node x={360} y={70} delay={0.5} /><Node x={378} y={190} delay={1} /><Node x={62} y={210} delay={1.5} />
    </Art>
  );
}

/** Tangled manual work next to one clean AI pipeline. */
export function TangleToFlow() {
  return (
    <Art label="Tangled manual work turned into straight automated lines by AI" view="0 0 440 200">
      <Ink d="M14 40C90 20 20 130 96 110S40 60 132 92M14 100C70 170 90 10 128 84S60 190 132 108M14 160C120 190 10 70 90 60S60 130 132 100" />
      <Ink delay={0.4} d="M168 68h64a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10h-64a10 10 0 0 1-10-10V78a10 10 0 0 1 10-10Z" />
      <circle className="beat glow" cx="200" cy="100" r="18" />
      <Label x={200} y={106}>AI</Label>
      {["M242 82C290 82 290 44 330 44H418", "M242 100H418", "M242 118C290 118 290 156 330 156H418"].map((d, i) => (
        <g key={d}><Ink d={d} delay={0.6} /><Flow d={d} delay={i * 0.4} /></g>
      ))}
      {[44, 100, 156].map((y, i) => <Node key={y} x={420} y={y} r={7} delay={i * 0.3} />)}
    </Art>
  );
}
