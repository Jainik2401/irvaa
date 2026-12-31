"use client";
import { useEffect } from "react";

// Page-wide motion: scroll reveals, progress bar and magnetic buttons.
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    // Threshold 0 so blocks taller than the screen (legal pages, module cards) still appear.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    root.classList.add("motion");

    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", String(max ? window.scrollY / max : 0));
    };

    const fine = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    const magnets = fine ? [...document.querySelectorAll<HTMLElement>(".magnetic")] : [];
    const pull = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const b = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.2}px ${(e.clientY - b.top - b.height / 2) * 0.35}px`;
    };
    const release = (e: PointerEvent) => {
      (e.currentTarget as HTMLElement).style.translate = "";
    };
    magnets.forEach((m) => {
      m.addEventListener("pointermove", pull);
      m.addEventListener("pointerleave", release);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      magnets.forEach((m) => {
        m.removeEventListener("pointermove", pull);
        m.removeEventListener("pointerleave", release);
      });
    };
  }, []);

  return <div className="progress" aria-hidden="true" />;
}
