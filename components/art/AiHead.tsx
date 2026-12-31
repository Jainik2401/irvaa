"use client";
import { useEffect, useRef } from "react";
import { integrations } from "@/lib/content/integrations";

type P = [number, number, number];
const TAU = Math.PI * 2;
const loop = (n: number, f: (a: number) => P) => Array.from({ length: n + 1 }, (_, i) => f((i / n) * TAU));
/** Squared-off circle: gives the head its rounded-box shape. */
const sq = (v: number, p: number) => Math.sign(v) * Math.abs(v) ** p;

// Head outline as [height, half width, half depth].
const skull: P[] = [[0.92, 0.2, 0.18], [0.82, 0.52, 0.46], [0.62, 0.72, 0.62], [0.32, 0.82, 0.7], [0, 0.84, 0.72], [-0.32, 0.78, 0.68], [-0.6, 0.62, 0.55], [-0.76, 0.36, 0.32]];
const ring = ([y, w, d]: P) => loop(44, (a) => [sq(Math.cos(a), 0.7) * w, y, sq(Math.sin(a), 0.7) * d]);
/** Darker stand-ins for the neon colours, used on the light theme. */
const LIGHT: Record<string, string> = {
  "#4f9dff": "#2563d9", "#2f6fe0": "#1e4bb8", "#3f7dff": "#2f62e0", "#5ff3ff": "#0284c7", "#8ffcff": "#0369a1",
  "#b69bff": "#6d45d9", "#ff8ad8": "#d6338f", "#ffffff": "#0b1533", "#081633": "#ffffff", "#4fd8ff": "#2f62e0", "#d8f4ff": "#0b1533",
};
/** Depth of the face surface, so features sit just in front of it. */
const front = (x: number) => 0.74 - 0.2 * (x / 0.8) ** 2;
const face = (pts: [number, number][]): P[] => pts.map(([x, y]) => [x, y, front(x)]);

/** 3D line-art AI assistant. Turns toward the cursor, blinks, talks, and fires sparks on click. */
export default function AiHead() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, visible = true, excited = 0;
    let yaw = 0, pitch = 0, wantYaw = 0, wantPitch = 0;
    let sparks: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
    let cy = 1, sy = 0, cx = 1, sx = 0;
    let light = false;
    const tone = (c: string) => (light ? LIGHT[c] ?? c : c);

    const project = ([x, y, z]: P) => {
      const x1 = x * cy + z * sy, z1 = z * cy - x * sy;
      const y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
      const s = Math.min((W / 2 - 45) / 1.63, H * 0.3), f = 5 / (5 - z2); // keeps the orbit labels on the canvas
      return { x: W / 2 + x1 * s * f, y: H / 2 - y1 * s * f, z: z2 };
    };

    /** Stroke a 3D polyline: a soft wide pass for glow, then a sharp one. Far parts fade. */
    function line(pts: P[], color: string, width = 1.2, strength = 1) {
      const q = pts.map(project);
      for (const [w, o] of [[width * 4, 0.1], [width, 1]] as const) {
        ctx.lineWidth = w;
        ctx.strokeStyle = tone(color);
        for (let i = 1; i < q.length; i++) {
          const a = q[i - 1]!, b = q[i]!;
          ctx.globalAlpha = o * strength * Math.max(0.12, Math.min(1, 0.55 + (a.z + b.z) * 0.45));
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    function dot(p: P, r: number, color: string) {
      const q = project(p);
      ctx.globalAlpha = 1;
      ctx.fillStyle = tone(color);
      ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, TAU); ctx.fill();
    }

    function orbit(t: number, radius: number, tilt: number, half: "back" | "front") {
      const point = (a: number): P => [Math.cos(a) * radius, Math.sin(a) * tilt - 0.1, Math.sin(a) * radius];
      const arc = Array.from({ length: 49 }, (_, i) => point((half === "front" ? 0 : Math.PI) + (i / 48) * Math.PI));
      line(arc, "#3f7dff", 1, 0.55);
      integrations.forEach((m, i) => {
        if (i % 2 !== (tilt > 0 ? 0 : 1)) return;
        const a = (((t * 0.25 * (tilt > 0 ? 1 : -1) + (i / integrations.length) * TAU) % TAU) + TAU) % TAU;
        if ((a < Math.PI) !== (half === "front")) return;
        const q = project(point(a));
        ctx.font = `600 ${W < 500 ? 10 : 12}px ${getComputedStyle(document.body).fontFamily}`;
        const w = ctx.measureText(m.name).width + 18;
        ctx.globalAlpha = half === "front" ? 1 : 0.45;
        ctx.fillStyle = tone("#081633");
        ctx.strokeStyle = tone("#4fd8ff");
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(q.x - w / 2, q.y - 12, w, 24, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = tone("#d8f4ff");
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(m.name, q.x, q.y + 1);
      });
    }

    function draw(ms: number) {
      const t = still ? 0 : ms / 1000;
      light = document.documentElement.dataset.theme === "light";
      yaw += (wantYaw + (still ? 0.35 : Math.sin(t * 0.6) * 0.22) - yaw) * (still ? 1 : 0.06);
      pitch += (wantPitch - pitch) * (still ? 1 : 0.06);
      cy = Math.cos(yaw); sy = Math.sin(yaw); cx = Math.cos(pitch); sx = Math.sin(pitch);
      excited *= 0.97;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";

      orbit(t, 1.55, 0.42, "back");
      orbit(t, 1.38, -0.5, "back");

      skull.forEach((s) => line(ring(s), "#4f9dff", 1, 0.6));
      for (let m = 0; m < 12; m++) {
        const a = (m / 12) * TAU + TAU / 24;
        line(skull.map(([y, w, d]) => [sq(Math.cos(a), 0.7) * w, y, sq(Math.sin(a), 0.7) * d]), "#2f6fe0", 1, 0.45);
      }
      // Visor
      const visor = loop(48, (a) => [sq(Math.cos(a), 0.45) * 0.62, sq(Math.sin(a), 0.6) * 0.33 + 0.08, 0]);
      line(face(visor.map(([x, y]) => [x, y])), "#5ff3ff", 2);
      // Eyes, blinking every few seconds
      const blink = t % 4.2 > 4.05 ? 0.12 : 1;
      [-0.27, 0.27].forEach((ex) => {
        line(face(loop(24, (a) => [ex + Math.cos(a) * 0.12, 0.1 + Math.sin(a) * 0.12 * blink, 0]).map(([x, y]) => [x, y])), "#8ffcff", 2.4);
        dot([ex + yaw * 0.06, 0.1, front(ex) + 0.02], 3.5 * blink, "#ffffff");
      });
      // Voice waveform mouth
      line(face(Array.from({ length: 33 }, (_, i) => {
        const x = -0.34 + (i / 32) * 0.68;
        const swell = Math.cos((x / 0.34) * (Math.PI / 2));
        return [x, -0.43 + Math.sin(i * 1.3 + t * 9) * (0.035 + excited * 0.08) * swell];
      })), "#b69bff", 1.6);
      // Forehead circuit
      [[[-0.3, 0.72], [-0.3, 0.58], [-0.12, 0.5]], [[0, 0.8], [0, 0.5]], [[0.3, 0.72], [0.3, 0.58], [0.12, 0.5]]].forEach((path) => {
        const pts = face(path as [number, number][]);
        line(pts, "#b69bff", 1.2);
        dot(pts[pts.length - 1]!, 2.6, "#b69bff");
      });
      // Headset: ear cups, band and microphone
      [-1, 1].forEach((side) => {
        [0.28, 0.19, 0.09].forEach((r, i) => line(loop(28, (a) => [side * (0.86 + i * 0.05), Math.cos(a) * r, Math.sin(a) * r]), i ? "#5ff3ff" : "#4f9dff", 1.6));
      });
      line(Array.from({ length: 25 }, (_, i) => {
        const a = (i / 24) * Math.PI;
        return [Math.cos(a) * 0.96, 0.22 + Math.sin(a) * 0.86, 0];
      }), "#4f9dff", 2.2);
      line([[-0.96, -0.2, 0.1], [-0.82, -0.46, 0.45], [-0.55, -0.55, 0.68], [-0.32, -0.56, 0.74]], "#5ff3ff", 2);
      dot([-0.32, -0.56, 0.74], 5, "#5ff3ff");
      // Antenna
      line([[0, 1.08, 0], [0, 1.34, 0]], "#4f9dff", 2);
      dot([0, 1.4, 0], 5 + Math.sin(t * 4) * 1.5, "#ff8ad8");
      const wave = (t * 0.8) % 1;
      line(loop(28, (a) => [Math.cos(a) * wave * 0.4, 1.4, Math.sin(a) * wave * 0.4]), "#ff8ad8", 1, 1 - wave);
      // Neck, shoulders and chest light
      [-0.86, -0.96].forEach((y) => line(loop(32, (a) => [Math.cos(a) * 0.3, y, Math.sin(a) * 0.26]), "#2f6fe0", 1.4));
      [[-1.08, 0.66], [-1.28, 0.98], [-1.46, 1.14]].forEach(([y, r]) => line(loop(48, (a) => [Math.cos(a) * r!, y!, Math.sin(a) * r! * 0.55]), "#4f9dff", 1, 0.55));
      line(face(loop(24, (a) => [Math.cos(a) * 0.1, -1.25 + Math.sin(a) * 0.1, 0]).map(([x, y]) => [x, y])), "#5ff3ff", 2);
      // Scan line sweeping over the head
      const scan = Math.sin(t * 1.3) * 0.85;
      const near = skull.reduce((a, b) => (Math.abs(b[0] - scan) < Math.abs(a[0] - scan) ? b : a));
      line(ring([scan, near[1] * 1.07, near[2] * 1.07]), "#5ff3ff", 1.6, 0.8);

      orbit(t, 1.38, -0.5, "front");
      orbit(t, 1.55, 0.42, "front");

      sparks = sparks.filter((s) => s.life > 0);
      sparks.forEach((s) => {
        s.x += s.vx; s.y += s.vy; s.vy += 0.05; s.life -= 0.018;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.strokeStyle = tone("#8ffcff");
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 4, s.y - s.vy * 4); ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }

    function loopFrame(ms: number) {
      if (visible) draw(ms);
      raf = requestAnimationFrame(loopFrame);
    }
    function resize() {
      const box = canvas.getBoundingClientRect();
      W = box.width; H = box.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw(0);
    }
    const move = (e: PointerEvent) => {
      if (still) return;
      const box = canvas.getBoundingClientRect();
      wantYaw = Math.max(-0.8, Math.min(0.8, (e.clientX - box.left - W / 2) / window.innerWidth));
      wantPitch = Math.max(-0.35, Math.min(0.35, (e.clientY - box.top - H / 2) / window.innerHeight / 1.6));
    };
    const burst = (e: PointerEvent) => {
      if (still) return;
      excited = 1;
      const box = canvas.getBoundingClientRect();
      for (let i = 0; i < 44; i++) {
        const a = Math.random() * TAU, v = 2 + Math.random() * 5;
        sparks.push({ x: e.clientX - box.left, y: e.clientY - box.top, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1 });
      }
    };
    const seen = new IntersectionObserver(([entry]) => { visible = entry!.isIntersecting; });
    seen.observe(canvas);
    window.addEventListener("resize", resize);
    const retheme = () => { if (still) draw(0); };
    window.addEventListener("themechange", retheme);
    window.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", burst);
    resize();
    if (!still) raf = requestAnimationFrame(loopFrame);
    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("themechange", retheme);
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", burst);
    };
  }, []);

  return <canvas ref={ref} className="head" role="img" aria-label="3D line drawing of an AI assistant wearing a headset, circled by marketplace names" />;
}
