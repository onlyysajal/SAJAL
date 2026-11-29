"use client";

import { useEffect, useRef, useState } from "react";

const BGM_SRC = "/audio/bg-music.mp3";
const START_TIME = 16;

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.58;
    let enabled = localStorage.getItem("sajal-bgm") !== "off";

    const emitState = (playing: boolean) => {
      setNeedsTap(enabled && !playing);
      window.dispatchEvent(
        new CustomEvent("sajal-bgm-state", { detail: { enabled, playing } })
      );
    };

    const ensureFromSixteen = () => {
      try {
        if (audio.readyState >= 1 && audio.currentTime < START_TIME - 0.4) {
          audio.currentTime = START_TIME;
        }
      } catch {
        // Ignore seek errors before metadata loads
      }
    };

    const startPlayback = async () => {
      if (!enabled) {
        emitState(false);
        return;
      }
      ensureFromSixteen();
      try {
        await audio.play();
        ensureFromSixteen();
        emitState(true);
      } catch {
        emitState(false);
      }
    };

    const handleLoadedMetadata = () => {
      ensureFromSixteen();
    };

    const handlePlaying = () => {
      ensureFromSixteen();
      emitState(true);
    };

    const handlePause = () => {
      emitState(false);
    };

    const handleTimeUpdate = () => {
      if (!enabled || audio.paused) return;
      if (audio.duration && audio.currentTime >= audio.duration - 0.18) {
        audio.currentTime = START_TIME;
        void audio.play().catch(() => {});
      }
    };

    const handleEnded = () => {
      if (!enabled) return;
      audio.currentTime = START_TIME;
      void audio.play().catch(() => {});
    };

    // Android Chrome & iOS Safari require click / touchend / keydown to unlock media playback
    const handleUserGesture = (e: Event) => {
      if (!enabled || !audio.paused) return;
      if (e.target instanceof Element && e.target.closest("[data-bgm-toggle='true']")) {
        return;
      }
      void startPlayback();
    };

    const handleToggleRequest = () => {
      if (audio.paused) {
        enabled = true;
        localStorage.setItem("sajal-bgm", "on");
        void startPlayback();
      } else {
        enabled = false;
        localStorage.setItem("sajal-bgm", "off");
        audio.pause();
        emitState(false);
      }
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    window.addEventListener("click", handleUserGesture, { passive: true });
    window.addEventListener("touchend", handleUserGesture, { passive: true });
    window.addEventListener("keydown", handleUserGesture, { passive: true });
    window.addEventListener("sajal-bgm-toggle", handleToggleRequest);

    if (enabled) {
      void startPlayback();
    } else {
      emitState(false);
    }

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      window.removeEventListener("click", handleUserGesture);
      window.removeEventListener("touchend", handleUserGesture);
      window.removeEventListener("keydown", handleUserGesture);
      window.removeEventListener("sajal-bgm-toggle", handleToggleRequest);
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} src={BGM_SRC} preload="auto" playsInline />
      {needsTap && (
        <button
          type="button"
          className="audio-unlock-pill"
          data-bgm-toggle="true"
          onClick={() => window.dispatchEvent(new CustomEvent("sajal-bgm-toggle"))}
        >
          Tap to play music &amp; katana sound
        </button>
      )}
    </>
  );
}
