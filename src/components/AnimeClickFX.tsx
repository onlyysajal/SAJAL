"use client";

import { useEffect, useRef } from "react";

const KATANA_AUDIO_SRC = "/audio/katana-slash.mp3";

export default function AnimeClickFX() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const katanaBufferRef = useRef<AudioBuffer | null>(null);
  const rawAudioBytesRef = useRef<ArrayBuffer | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let lastTouchTap = 0;

    fetch(KATANA_AUDIO_SRC)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (!cancelled && buf) {
          rawAudioBytesRef.current = buf;
        }
      })
      .catch(() => {});

    const decodeIfNeeded = async (ctx: AudioContext) => {
      if (katanaBufferRef.current || !rawAudioBytesRef.current) return;
      try {
        const copy = rawAudioBytesRef.current.slice(0);
        const decoded = await ctx.decodeAudioData(copy);
        if (!cancelled) {
          katanaBufferRef.current = decoded;
        }
      } catch {
        // Fallback HTMLAudioElement handles playback
      }
    };

    const playKatanaSlashSound = (isSectionOrInteractive: boolean) => {
      if (localStorage.getItem("sajal-sfx") === "off") return;

      const volume = isSectionOrInteractive ? 0.85 : 0.62;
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

        if (katanaBufferRef.current && ctx.state === "running") {
          const source = ctx.createBufferSource();
          source.buffer = katanaBufferRef.current;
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

      const clip = new Audio(KATANA_AUDIO_SRC);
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

    const triggerFX = (target: EventTarget | null, x: number, y: number) => {
      if (
        target instanceof Element &&
        target.closest("[data-sfx-toggle='true'], [data-bgm-toggle='true']")
      ) {
        return;
      }
      const hitSection = pulseClickedSection(target);
      spawnBurst(x, y);
      playKatanaSlashSound(hitSection);
    };

    // Mouse gets instant 0ms response on pointerdown; touch unlocks audio reliably on click
    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        lastTouchTap = Date.now();
        return;
      }
      triggerFX(e.target, e.clientX, e.clientY);
    };

    const handleClick = (e: MouseEvent) => {
      if (Date.now() - lastTouchTap < 700 || e.detail === 0) {
        triggerFX(
          e.target,
          e.clientX || window.innerWidth / 2,
          e.clientY || window.innerHeight / 2
        );
      }
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("click", handleClick);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  return null;
}
