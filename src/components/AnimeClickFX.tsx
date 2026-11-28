"use client";

import { useEffect } from "react";

export default function AnimeClickFX() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const spawnBurst = (x: number, y: number) => {
      const layer = document.createElement("div");
      layer.className = "anime-click-fx";
      layer.style.left = `${x}px`;
      layer.style.top = `${y}px`;

      // Katana light slash with randomized crisp angle
      const slash = document.createElement("span");
      slash.className = "anime-slash";
      const angle = -38 + (Math.random() - 0.5) * 32;
      slash.style.setProperty("--slash-angle", `${angle}deg`);

      // Expanding cyber reticle ring
      const ring = document.createElement("span");
      ring.className = "anime-shockwave";

      layer.appendChild(slash);
      layer.appendChild(ring);

      // 6 directional cyber-sakura sparks
      for (let i = 0; i < 6; i++) {
        const spark = document.createElement("span");
        spark.className = "anime-spark";
        const rad = (i / 6) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 28 + Math.random() * 28;
        spark.style.setProperty("--tx", `${Math.cos(rad) * dist}px`);
        spark.style.setProperty("--ty", `${Math.sin(rad) * dist}px`);
        layer.appendChild(spark);
      }

      document.body.appendChild(layer);
      window.setTimeout(() => {
        layer.remove();
      }, 580);
    };

    const pulseClickedSection = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      const section = target.closest(
        ".glass-card, .channel-card, section, .btn"
      );
      if (!section) return;

      section.classList.remove("anime-section-pulse");
      // Force reflow so rapid consecutive clicks replay the animation
      void (section as HTMLElement).offsetWidth;
      section.classList.add("anime-section-pulse");
      window.setTimeout(() => {
        section.classList.remove("anime-section-pulse");
      }, 650);
    };

    const handlePointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY);
      pulseClickedSection(e.target);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return null;
}
