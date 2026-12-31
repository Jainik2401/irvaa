"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Page-wide effects: reveals, number count-up, card tilt and spotlight, magnetic buttons, cursor glow. */
export default function Fx() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const countUp = (el: HTMLElement) => {
      const final = el.dataset.count!;
      const match = final.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
      // Values such as "24/7" or "AI" are not quantities.
      if (still || !match || match[3]!.startsWith("/7")) return;
      const [, pre, num, post] = match;
      const decimals = num!.split(".")[1]?.length ?? 0;
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        el.textContent = p === 1 ? final : `${pre}${(Number(num) * (1 - (1 - p) ** 3)).toFixed(decimals)}${post}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        e.target.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
        observer.unobserve(e.target);
      }),
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    root.classList.add("motion");

    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", String(max ? window.scrollY / max : 0));
    };
    let tilted: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      if (still || e.pointerType !== "mouse") return;
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
      const target = e.target as Element;
      const card = target.closest<HTMLElement>(".card, .stat, .point");
      if (tilted && tilted !== card) tilted.style.transform = "";
      tilted = card;
      if (card) {
        const b = card.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        card.style.setProperty("--x", `${x * 100}%`);
        card.style.setProperty("--y", `${y * 100}%`);
        card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-4px)`;
      }
      const button = target.closest<HTMLElement>(".magnetic");
      if (magnet && magnet !== button) magnet.style.translate = "";
      magnet = button;
      if (button) {
        const b = button.getBoundingClientRect();
        button.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.2}px ${(e.clientY - b.top - b.height / 2) * 0.35}px`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, [pathname]);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="aurora" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
    </>
  );
}
