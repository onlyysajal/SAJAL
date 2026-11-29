"use client";

import { useEffect, useRef } from "react";

export default function AnimeClickFX() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ensureAudio = (): { ctx: AudioContext; noise: AudioBuffer } | null => {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      if (!noiseBufferRef.current) {
        const length = Math.floor(ctx.sampleRate * 0.32);
        const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        noiseBufferRef.current = buffer;
      }

      return { ctx, noise: noiseBufferRef.current };
    };

    const playKatanaSlashSound = (isSectionOrInteractive: boolean) => {
      if (localStorage.getItem("sajal-sfx") === "off") return;
      const audio = ensureAudio();
      if (!audio) return;

      const { ctx, noise } = audio;
      const now = ctx.currentTime;
      const pitchJitter = 0.94 + Math.random() * 0.12;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isSectionOrInteractive ? 0.34 : 0.24, now);
      masterGain.connect(ctx.destination);

      // 1. Razor-sharp air slice (sweeping bandpass noise)
      const whooshSrc = ctx.createBufferSource();
      whooshSrc.buffer = noise;

      const whooshFilter = ctx.createBiquadFilter();
      whooshFilter.type = "bandpass";
      whooshFilter.Q.setValueAtTime(2.6, now);
      whooshFilter.frequency.setValueAtTime(3600 * pitchJitter, now);
      whooshFilter.frequency.exponentialRampToValueAtTime(420, now + 0.15);

      const whooshGain = ctx.createGain();
      whooshGain.gain.setValueAtTime(0.001, now);
      whooshGain.gain.linearRampToValueAtTime(0.95, now + 0.015);
      whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

      whooshSrc.connect(whooshFilter);
      whooshFilter.connect(whooshGain);
      whooshGain.connect(masterGain);
      whooshSrc.start(now);
      whooshSrc.stop(now + 0.18);

      // 2. Metallic katana steel zing ("shing!")
      const bladeFreqs = [2280 * pitchJitter, 3440 * pitchJitter];
      bladeFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq * 1.06, now + 0.01);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.92, now + 0.24);

        oscGain.gain.setValueAtTime(0.001, now);
        oscGain.gain.linearRampToValueAtTime(idx === 0 ? 0.22 : 0.14, now + 0.018);
        oscGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.25);

        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start(now + 0.006);
        osc.stop(now + 0.26);
      });

      // 3. Punchy impact transient on section / card / button clicks
      if (isSectionOrInteractive) {
        const thump = ctx.createOscillator();
        const thumpGain = ctx.createGain();
        thump.type = "sine";
        thump.frequency.setValueAtTime(175, now);
        thump.frequency.exponentialRampToValueAtTime(48, now + 0.075);

        thumpGain.gain.setValueAtTime(0.32, now);
        thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        thump.connect(thumpGain);
        thumpGain.connect(masterGain);
        thump.start(now);
        thump.stop(now + 0.085);
      }
    };

    const spawnBurst = (x: number, y: number) => {
      if (reducedMotion) return;
      const layer = document.createElement("div");
      layer.className = "anime-click-fx";
      layer.style.left = `${x}px`;
      layer.style.top = `${y}px`;

      const slash = document.createElement("span");
      slash.className = "anime-slash";
      const angle = -38 + (Math.random() - 0.5) * 32;
      slash.style.setProperty("--slash-angle", `${angle}deg`);

      const ring = document.createElement("span");
      ring.className = "anime-shockwave";

      layer.appendChild(slash);
      layer.appendChild(ring);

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

    const pulseClickedSection = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      const section = target.closest(
        ".glass-card, .channel-card, section, .btn, nav a"
      );
      if (!section) return false;

      if (!reducedMotion) {
        section.classList.remove("anime-section-pulse");
        void (section as HTMLElement).offsetWidth;
        section.classList.add("anime-section-pulse");
        window.setTimeout(() => {
          section.classList.remove("anime-section-pulse");
        }, 650);
      }
      return true;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.target instanceof Element && e.target.closest("[data-sfx-toggle='true']")) {
        return;
      }
      const hitSection = pulseClickedSection(e.target);
      spawnBurst(e.clientX, e.clientY);
      playKatanaSlashSound(hitSection);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  return null;
}
