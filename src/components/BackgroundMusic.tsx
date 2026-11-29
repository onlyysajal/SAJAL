"use client";

import { useEffect, useRef } from "react";

const BGM_SRC = "/audio/bg-music.mp3";
const START_TIME = 16;

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(BGM_SRC);
    audio.preload = "auto";
    audio.volume = 0.36;
    audioRef.current = audio;

    let enabled = localStorage.getItem("sajal-bgm") !== "off";
    let started = false;

    const emitState = (playing: boolean) => {
      window.dispatchEvent(
        new CustomEvent("sajal-bgm-state", { detail: { enabled, playing } })
      );
    };

    const seekToLoopStart = () => {
      try {
        if (audio.readyState >= 1 && audio.currentTime < START_TIME) {
          audio.currentTime = START_TIME;
        }
      } catch {
        // Ignore seek errors before metadata loads
      }
    };

    const startPlayback = async () => {
      if (!enabled) return;
      seekToLoopStart();
      try {
        await audio.play();
        if (audio.currentTime < START_TIME) {
          audio.currentTime = START_TIME;
        }
        started = true;
        emitState(true);
      } catch {
        // Autoplay blocked until first user interaction
        emitState(false);
      }
    };

    const handleLoadedMetadata = () => {
      if (audio.currentTime < START_TIME) {
        audio.currentTime = START_TIME;
      }
    };

    const handleTimeUpdate = () => {
      if (!enabled) return;
      // Seamless loop back to 16s right before track ends
      if (audio.duration && audio.currentTime >= audio.duration - 0.15) {
        audio.currentTime = START_TIME;
        if (audio.paused) {
          void audio.play().catch(() => {});
        }
      }
    };

    const handleEnded = () => {
      if (!enabled) return;
      audio.currentTime = START_TIME;
      void audio.play().catch(() => {});
    };

    const handleFirstInteraction = (e: Event) => {
      if (!enabled || started) return;
      if (e.target instanceof Element && e.target.closest("[data-bgm-toggle='true']")) {
        return;
      }
      void startPlayback();
    };

    const handleToggleRequest = () => {
      enabled = !enabled;
      localStorage.setItem("sajal-bgm", enabled ? "on" : "off");
      if (enabled) {
        void startPlayback();
      } else {
        audio.pause();
        emitState(false);
      }
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
    window.addEventListener("keydown", handleFirstInteraction, { passive: true });
    window.addEventListener("sajal-bgm-toggle", handleToggleRequest);

    if (enabled) {
      void startPlayback();
    } else {
      emitState(false);
    }

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("sajal-bgm-toggle", handleToggleRequest);
      audioRef.current = null;
    };
  }, []);

  return null;
}
