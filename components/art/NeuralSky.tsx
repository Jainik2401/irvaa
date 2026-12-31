"use client";
import { useEffect, useRef } from "react";

/** Living neural network behind every page: drifting neurons, firing signals, cursor links. */
export default function NeuralSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0;
    let nodes: { x: number; y: number; vx: number; vy: number; z: number }[] = [];
    let pulses: { a: number; b: number; t: number }[] = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = Array.from({ length: Math.min(110, Math.round((W * H) / 14000)) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        z: 0.3 + Math.random() * 0.7,
      }));
      pulses = [];
      if (still) frame();
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);
      const light = document.documentElement.dataset.theme === "light";
      const [link, hover, neuron] = light ? ["47,98,224", "2,132,199", "60,90,190"] : ["90,170,255", "80,240,255", "140,200,255"];
      const lift = still ? 0 : window.scrollY;
      // Deeper neurons move less when scrolling, which gives the field depth.
      const at = nodes.map((n) => {
        if (!still) {
          n.x = (n.x + n.vx + W) % W;
          n.y = (n.y + n.vy + H) % H;
        }
        return { x: n.x, y: (((n.y - lift * n.z * 0.18) % H) + H) % H, z: n.z };
      });
      ctx.lineWidth = 1;
      for (let i = 0; i < at.length; i++) {
        const a = at[i]!;
        for (let j = i + 1; j < at.length; j++) {
          const b = at[j]!;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > 130) continue;
          ctx.strokeStyle = `rgba(${link},${(1 - d / 130) * 0.22})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          if (!still && pulses.length < 26 && Math.random() < 0.0004) pulses.push({ a: i, b: j, t: 0 });
        }
        const m = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (m < 190) {
          ctx.strokeStyle = `rgba(${hover},${(1 - m / 190) * 0.6})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${neuron},${a.z * 0.7})`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.z * 1.8, 0, Math.PI * 2); ctx.fill();
      }
      pulses = pulses.filter((p) => (p.t += 0.018) < 1);
      ctx.fillStyle = light ? "#0284c7" : "#5ff3ff";
      pulses.forEach((p) => {
        const a = at[p.a]!, b = at[p.b]!;
        if (Math.hypot(a.x - b.x, a.y - b.y) > 200) return; // wrapped around the screen
        ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t, 2.2, 0, Math.PI * 2); ctx.fill();
      });
      if (!still) raf = requestAnimationFrame(frame);
    }

    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener("resize", resize);
    const retheme = () => { if (still) frame(); };
    window.addEventListener("themechange", retheme);
    window.addEventListener("pointermove", move);
    resize();
    if (!still) raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("themechange", retheme);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
