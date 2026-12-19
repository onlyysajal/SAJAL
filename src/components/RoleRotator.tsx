"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "Student Builder",
  "Future Software Eng",
  "Three.js Creator",
  "AI Explorer",
];

export default function RoleRotator() {
  const [index, setIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setAnimating(true);
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % ROLES.length);
        setAnimating(false);
      }, 220);
    }, 2400);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="role-pill-box" aria-live="polite">
      <span className={`role-pill-text ${animating ? "is-switching" : ""}`}>
        {ROLES[index]}
      </span>
    </div>
  );
}
