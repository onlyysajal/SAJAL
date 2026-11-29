"use client";

import { useEffect, useRef } from "react";

const KATANA_AUDIO_SRC = "/audio/katana-slash.mp3";

export default function AnimeClickFX() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const katanaBufferRef = useRef<AudioBuffer | null>(null);
  const rawAudioBytesRef = useRef<ArrayBuffer | null>(null);
  const fallbackAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;

    // Preload raw MP3 bytes & HTMLAudio fallback
    const preloadAudio = new Audio(KATANA_AUDIO_SRC);
    preloadAudio.preload = "auto";
    fallbackAudioRef.current = preloadAudio;

    fetch(KATANA_AUDIO_SRC)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (!cancelled && buf) {
          rawAudioBytesRef.current = buf;
        }
      })
      .catch(() => {
        // Fallback HTMLAudioElement will handle playback
      });

    const decodeIfNeeded = async (ctx: AudioContext) => {
      if (katanaBufferRef.current || !rawAudioBytesRef.current) return;
      try {
        const copy = rawAudioBytesRef.current.slice(0);
        const decoded = await ctx.decodeAudioData(copy);
        if (!cancelled) {
          katanaBufferRef.current = decoded;
        }
      } catch {
        // Ignore decode failure and use HTMLAudio fallback
      }
    };

    const playKatanaSlashSound = (isSectionOrInteractive: boolean) => {
      if (localStorage.getItem("sajal-sfx") === "off") return;

      const volume = isSectionOrInteractive ? 0.72 : 0.48;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (AudioCtx) {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") {
          void ctx.resume();
        }

        if (katanaBufferRef.current) {
          const source = ctx.createBufferSource();
          source.buffer = katanaBufferRef.current;
          // Slight natural speed variation so repeated clicks feel organic
          source.playbackRate.value = 0.97 + Math.random() * 0.06;

          const gain = ctx.createGain();
          gain.gain.value = volume;
          source.connect(gain);
          gain.connect(ctx.destination);
          source.start(0);
          return;
        }

        void decodeIfNeeded(ctx);
      }

      // Immediate fallback for the very first click while AudioBuffer decodes
      const clip = fallbackAudioRef.current
        ? (fallbackAudioRef.current.cloneNode() as HTMLAudioElement)
        : new Audio(KATANA_AUDIO_SRC);
      clip.volume = volume;
      void clip.play().catch(() => {});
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
      cancelled = true;
      window.removeEventListener("pointerdown", handlePointerDown);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  return null;
}
