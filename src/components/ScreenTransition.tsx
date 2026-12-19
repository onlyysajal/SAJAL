"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const PAGE_LABELS: Record<string, string> = {
  "/": "HOME",
  "/about": "MY STORY",
  "/skills": "SKILLS",
  "/projects": "PROJECTS",
  "/contact": "CONTACT",
};

function getRouteLabel(path: string): string {
  const clean = path === "/" ? "/" : path.replace(/\/$/, "");
  return PAGE_LABELS[clean] || "PAGE";
}

export default function ScreenTransition() {
  const pathname = usePathname() || "/";
  const prevPathRef = useRef<string | null>(null);

  const [bootVisible, setBootVisible] = useState(true);
  const [bootFading, setBootFading] = useState(false);
  const [progress, setProgress] = useState(1);

  const [routeLabel, setRouteLabel] = useState<string | null>(null);

  // Clean 01 -> 100 boot loader
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setBootVisible(false);
      return;
    }

    setProgress(1);
    let frame = 0;
    const start = performance.now();
    const duration = 1250;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const nextValue = Math.max(1, Math.min(100, Math.round(1 + eased * 99)));
      setProgress(nextValue);

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setBootFading(true);
          window.setTimeout(() => setBootVisible(false), 360);
        }, 120);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let hideTimer: number | undefined;
    const onManualTrigger = (e: Event) => {
      const label = (e as CustomEvent<{ label?: string }>).detail?.label || "NEXT";
      setRouteLabel(label);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setRouteLabel(null), 600);
    };

    window.addEventListener("sajal-route-loading", onManualTrigger);
    return () => {
      window.clearTimeout(hideTimer);
      window.removeEventListener("sajal-route-loading", onManualTrigger);
    };
  }, []);

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;

    prevPathRef.current = pathname;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    setRouteLabel(getRouteLabel(pathname));
    const timer = window.setTimeout(() => setRouteLabel(null), 420);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!elements.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      document.documentElement.style.setProperty("--scroll-progress", pct.toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const dismissBoot = () => {
    setBootFading(true);
    window.setTimeout(() => setBootVisible(false), 220);
  };

  return (
    <>
      {bootVisible && (
        <div
          className={`preloader-screen ${bootFading ? "is-leaving" : ""}`}
          onClick={dismissBoot}
          role="status"
          aria-label={`Loading portfolio ${progress} percent`}
        >
          <div className="preloader-center-stack">
            <div className="preloader-track">
              <div className="preloader-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="preloader-telemetry">
            <div className="telemetry-counter">
              {String(progress).padStart(2, "0")}
            </div>
          </div>

          <button
            type="button"
            className="preloader-skip"
            onClick={(e) => {
              e.stopPropagation();
              dismissBoot();
            }}
          >
            Skip
          </button>
        </div>
      )}

      {routeLabel && (
        <div className="route-loader" aria-live="polite">
          <div className="route-loader-text">
            <span>LOADING</span>{" "}
            <span className="route-loader-accent">{routeLabel}</span>
            <span className="route-loader-dots">
              <span>.</span>
              <span>.</span>
            </span>
          </div>
        </div>
      )}
    </>
  );
}
