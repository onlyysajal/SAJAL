"use client";

import { useEffect, useRef, useState } from "react";

export default function PullCordTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [pullOffset, setPullOffset] = useState(0);
  const [tugging, setTugging] = useState(false);

  const draggingRef = useRef(false);
  const startYRef = useRef(0);
  const maxPullRef = useRef(0);

  useEffect(() => {
    const syncFromDom = () => {
      const current =
        document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      setTheme(current);
    };
    syncFromDom();

    const onThemeEvent = (e: Event) => {
      const next = (e as CustomEvent<{ theme?: "light" | "dark" }>).detail?.theme;
      if (next === "dark" || next === "light") {
        setTheme(next);
      } else {
        syncFromDom();
      }
    };

    window.addEventListener("sajal-theme-change", onThemeEvent);
    return () => window.removeEventListener("sajal-theme-change", onThemeEvent);
  }, []);

  const toggleTheme = () => {
    const current =
      document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next: "light" | "dark" = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sajal-editorial-theme", next);
    setTheme(next);
    window.dispatchEvent(new CustomEvent("sajal-theme-change", { detail: { theme: next } }));
  };

  const triggerSpringToggle = () => {
    setTugging(true);
    setPullOffset(42);
    window.setTimeout(() => {
      toggleTheme();
      setPullOffset(0);
      window.setTimeout(() => setTugging(false), 320);
    }, 150);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    draggingRef.current = true;
    startYRef.current = e.clientY;
    maxPullRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current) return;
    const dy = Math.max(0, Math.min(72, e.clientY - startYRef.current));
    maxPullRef.current = Math.max(maxPullRef.current, dy);
    setPullOffset(dy);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;

    // Toggle either when dragged down >= 24px OR cleanly clicked/tapped
    if (maxPullRef.current >= 24 || maxPullRef.current < 6) {
      triggerSpringToggle();
    } else {
      setPullOffset(0);
    }
  };

  const cordHeight = 76 + pullOffset;

  return (
    <div className="pull-cord-anchor" aria-label="Theme switch pull cord">
      <button
        type="button"
        className={`pull-cord-btn ${tugging ? "is-tugging" : ""} ${theme === "dark" ? "is-dark" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          draggingRef.current = false;
          setPullOffset(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            triggerSpringToggle();
          }
        }}
        aria-label={
          theme === "light"
            ? "Pull cord to turn on dark mode"
            : "Pull cord to turn on light mode"
        }
        title={theme === "light" ? "Pull cord for Dark Mode" : "Pull cord for Light Mode"}
      >
        <span className="pull-cord-mount" aria-hidden="true" />
        <span
          className="pull-cord-string"
          style={{ height: `${cordHeight}px` }}
          aria-hidden="true"
        />
        <span className="pull-cord-knob" aria-hidden="true">
          <span className="pull-cord-ring" />
        </span>
        <span className="pull-cord-hint">
          {theme === "light" ? "PULL · DARK" : "PULL · LIGHT"}
        </span>
      </button>
    </div>
  );
}
